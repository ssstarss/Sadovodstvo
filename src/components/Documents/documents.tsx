import './documents.css';

export default function Documents() {
  return (
    <div id="documents__wrapper" className="documents__wrapper">
      <h2 className="documents__header">Документы</h2>
      <div className="documents__list">
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/9nLGrcrcHy9mUg"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Устав СНТ
            </a>
          </div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a
              href="https://disk.yandex.ru/i/yFD2i-rBHBhZaQ"
              className="documents__item-name"
              target="_blank"
              rel="noopener"
            >
              Смета по взносам 2025г
            </a>
          </div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a className="documents__item-name">Протокол собрания</a>
          </div>
          <div className="documents__item-document"></div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a className="documents__item-name">Годовые отчёты</a>
          </div>
          <div className="documents__item-document"></div>
        </div>
        <div className="documents__item">
          <div className="documents__item-header">
            <a className="documents__item-name">План работы на 2026 год</a>
          </div>
          <div className="documents__item-document"></div>
        </div>
      </div>
    </div>
  );
}
