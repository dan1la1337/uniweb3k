import { Link } from 'react-router-dom'
import PhonePreview from 'components/phone/PhonePreview'
import Button from 'components/ui/Button'
import { COMPARE_ROWS, getBestValue } from 'utils/compare'
import { getPhoneTitle } from 'utils/formatters'
import './CompareTable.css'

// Таблица сравнения: телефоны в столбцах, характеристики в строках.
// В числовых строках лучшее значение подсвечивается.
function CompareTable({ phones, onRemove }) {
  return (
    <div className="compare-table">
      <table className="compare-table__table">
        <thead>
          <tr>
            <th className="compare-table__corner" scope="col">
              Характеристика
            </th>
            {phones.map((phone) => (
              <th key={phone.id} className="compare-table__phone" scope="col">
                <div className="compare-table__preview">
                  <PhonePreview
                    brand={phone.brand}
                    os={phone.os}
                    color={phone.colors[0].hex}
                    title={getPhoneTitle(phone)}
                    view="back"
                  />
                </div>
                <Link className="compare-table__link" to={`/catalog/${phone.id}`}>
                  {getPhoneTitle(phone)}
                </Link>
                <Button variant="danger" onClick={() => onRemove(phone.id)}>
                  Убрать
                </Button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE_ROWS.map((row) => {
            const best = getBestValue(row, phones)

            return (
              <tr key={row.key}>
                <th className="compare-table__label" scope="row">
                  {row.label}
                </th>
                {phones.map((phone) => {
                  const value = row.getValue(phone)
                  const isBest = best !== null && value === best

                  return (
                    <td
                      key={phone.id}
                      className={
                        isBest
                          ? 'compare-table__cell compare-table__cell--best'
                          : 'compare-table__cell'
                      }
                    >
                      {row.format ? row.format(value) : value}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default CompareTable
