import './news.css';

export default function News() {
  return (
    <div className="news__wrapper" id="news__wrapper">
      <h2 className="news__header">Новости</h2>
      <div className="news__list">
        <div className="news__item">
          <div className="news__item-header">
            <a className="news__item-date">24 января 2026</a>
            <a className="news__item-name">Заседании правления СНТ</a>
          </div>
          <p className="news__item-text">
            В субботу прошло очередное заседание правления СНТ "Сельский Строитель", в котором
            приняла участие инициативная группа. Действующий председатель СНТ Каримова Г.А. сообщила
            об уволнении по собственной инициативе. Открыта вакансия на освободившуюся должность.
            <p>
              <a href="https://disk.yandex.ru/i/pAa_eROoTfPgQw" target="_blank" rel="noopener">
                Читать подробности
              </a>
            </p>
          </p>
        </div>
        <div className="news__item">
          <div className="news__item-header">
            <a className="news__item-date">Декабрь 2025</a>
            <a className="news__item-name"> Встреча инициативной группы</a>
          </div>
          <div className="news__item-text">
            <p>
              В конце декабря 2025 года состоялась встреча инициативной группы садоводов с
              председателем СНТ. По итогам встречи утверждён план мероприятий на январь 2026 года.
              Вы можете ознакомиться с документом по ссылке:
            </p>
            <p>
              <a href="https://disk.yandex.ru/i/YHSku9wOyPGmwA" target="_blank" rel="noopener">
                Итоги встречи инициативной группы
              </a>
            </p>
          </div>
        </div>
        <div className="news__item">
          <div className="news__item-header">
            <a className="news__item-date">31 декабря 2025</a>
            <a className="news__item-name"> С Новым годом!!!!</a>
          </div>
          <p className="news__item-text">
            Дорогие садоводы! С наступающим Новым годом! Пусть этот волшебный праздник принесет вам
            радость, здоровье и удачу в каждом вашем начинании. В новом году желаю вам обильных
            урожаев, крепких всходов и красивых цветущих садов! Пусть ваши усилия в саду увенчаются
            успехом, а каждая семечка превращается в полноценное чудо природы. Пусть в ваших садах
            всегда царит гармония и уют, а каждый день будет полон вдохновения для новых свершений.
            Желаю вам, чтобы зима подарила время для отдыха и планирования новых проектов на будущий
            сезон! С любовью к природе и уважением к вашему труду, поздравляю вас с Новым годом! С
            теплыми пожеланиями, Правление садоводства
          </p>
        </div>
      </div>
    </div>
  );
}
