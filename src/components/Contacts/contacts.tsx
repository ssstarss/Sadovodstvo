import './contacts.css';
import Request from '../Request/request';

export default function Contacts() {
  return (
    <div className="contacts__wrapper" id="contacts__wrapper">
      <h2 className="contacts__header">Контакты</h2>
      <div className="contacts__table">
        <div className="contacts__data">
          <p className="contacts__requisites-header">Контакты:</p>
          <div className="contacts__requisites-cell">
            <div className="contacts__requisites-item-wrapper">
              <a className="contacts__requisites-name">Наименование:</a>
              <a className="contacts__requisites-data">СНТ Сельский строитель</a>
            </div>
            <div className="contacts__requisites-item-wrapper">
              <a className="contacts__requisites-name">Председатель:</a>
              <a className="contacts__requisites-data">Каримова Галина Алексеевна</a>
            </div>
            <div className="contacts__requisites-item-wrapper">
              <a className="contacts__requisites-name">Телефон: </a>
              <a className="contacts__requisites-data">+7 960 936 7572</a>
            </div>
            <div className="contacts__requisites-item-wrapper">
              <a className="contacts__requisites-name">Электронная почта:</a>
              <a className="contacts__requisites-data">sntss2020@mail.ru</a>
            </div>
            <div className="contacts__requisites-item-wrapper">
              <a className="contacts__requisites-name">Адрес:</a>
              <a className="contacts__requisites-data">
                656906, г. Барнаул, ул. Змеиногорский тракт, 136г
              </a>
            </div>
          </div>
        </div>
        <Request></Request>
      </div>
    </div>
  );
}
