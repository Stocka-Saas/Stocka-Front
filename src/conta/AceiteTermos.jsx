import './aceite-termos.css';

export default function AceiteTermos({ checked, onChange }) {
  return (
    <div className="aceite-termos">
      <input
        id="aceite-termos"
        name="aceiteTermos"
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        required
      />
      <div>
        <label htmlFor="aceite-termos">
          Aceito os <a href="/termos" target="_blank" rel="noopener noreferrer">Termos de uso</a> e li a{' '}
          <a href="/privacidade" target="_blank" rel="noopener noreferrer">Política de privacidade</a>.
        </label>
      </div>
    </div>
  );
}
