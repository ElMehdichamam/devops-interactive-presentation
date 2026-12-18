/**
 * Tableau comparatif réutilisable (modèles, outils CI/CD, cloud…).
 * @param {Array<{id: string, label: string}>} columns Colonnes comparées
 * @param {Array<{label: string, cells: string[]}>} rows Une ligne par critère,
 *        `cells` aligné sur `columns`
 */
export function ComparisonTable({ columns, rows }) {
  return (
    <div className="tableau-conteneur" data-animate>
      <table className="tableau-comparatif">
        <thead>
          <tr>
            <th scope="col">Critère</th>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, index) => (
                <td key={columns[index]?.id ?? index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
