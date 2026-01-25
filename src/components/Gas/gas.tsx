import './gas.css';

export default function Gas() {
  return (
    <div id="gas__wrapper" className="documents__wrapper">
      <h2 className="documents__header">Газификация</h2>
      <h5 className="podvodka">
        Уважаемые садоводы, предлагаем ознакомиться с документами по проведению газа в наше
        садоводство:
      </h5>
      <div className="documents__list">
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/joIIB76zgcVkaQ"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Путеводитель
            </a>
          </div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/qV7CP_iqlmz09A"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Бюллетень (Шаблон)
            </a>
          </div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/esg8IheDa2f2LA"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Письмо (Шаблон)
            </a>
          </div>
          <div className="documents__item-document"></div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/esg8IheDa2f2LA"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Протокол (Шаблон)
            </a>
          </div>
          <div className="documents__item-document"></div>
        </div>
      </div>
    </div>
  );
}
