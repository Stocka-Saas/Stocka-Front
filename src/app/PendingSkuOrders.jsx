export default function PendingSkuOrders({ stores, products, onLink, onRetry }) {
  if (!stores?.length) return null;
  const unassigned = products.filter(product => !product.sku);
  const linked = new Map(products.filter(product => product.sku).map(product => [product.sku.trim().toLowerCase(), product.nome]));

  return (
    <section className="sku-pending" aria-labelledby="sku-pending-title">
      <div className="sku-pending-header">
        <div>
          <h2 id="sku-pending-title">Pedidos aguardando vínculo por SKU</h2>
          <p>Vincule os códigos a produtos do Stocka e reprocese os pedidos para liberar a publicação de estoque.</p>
        </div>
        <button type="button" onClick={onRetry}>Reprocessar pedidos</button>
      </div>
      {stores.map(store => (
        <div key={store.id} className="sku-pending-store">
          <h3>{store.nome} · {store.total} {store.total === 1 ? 'pedido' : 'pedidos'}</h3>
          {store.pedidos.map(order => (
            <details key={order.id}>
              <summary>Pedido {order.id}</summary>
              {order.semSku && <p>Há um item sem SKU. Preencha o código na loja e reprocese o pedido.</p>}
              {order.skus.map(sku => {
                const linkedProduct = linked.get(sku.trim().toLowerCase());
                return <div className="sku-pending-line" key={sku}>
                  <strong>{sku}</strong>
                  {linkedProduct ? (
                    <span>Vinculado a {linkedProduct} · aguardando reprocessamento</span>
                  ) : unassigned.length ? (
                    <form onSubmit={event => {
                      event.preventDefault();
                      const product = new FormData(event.currentTarget).get('produto');
                      if (product) onLink(store.id, sku, product);
                    }}>
                      <select name="produto" aria-label={`Produto para o SKU ${sku}`} defaultValue="" required>
                        <option value="" disabled>Selecione um produto sem SKU</option>
                        {unassigned.map(product => <option key={product.id} value={product.id}>{product.nome}</option>)}
                      </select>
                      <button type="submit">Vincular</button>
                    </form>
                  ) : <span>Use o SKU de um produto existente na loja ou cadastre um produto sem SKU para vincular.</span>}
                </div>;
              })}
            </details>
          ))}
          {store.total > store.pedidos.length && <p>Exibindo {store.pedidos.length} de {store.total} pedidos pendentes. Reprocese após resolver esses vínculos.</p>}
        </div>
      ))}
    </section>
  );
}
