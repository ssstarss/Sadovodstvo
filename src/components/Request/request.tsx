import './request.css';
import { useState } from 'react';
import PopUpCanvas from '../PopUpCanvas/popup__canvas';
import send__request from '../../functions/send_request';
import checkForm from '../../functions/checkForm';
import checkMobile from '../../functions/checkMobile';
export default function Request() {
  const [popup_message, setPopUpMessage] = useState('');
  const [isMobileOk, setMobileOk] = useState(false);
  const mobile_pattern = new RegExp(/\+7\([0-9]{3}\)[0-9]{3}\-[0-9]{4}/);
  return (
    <>
      <PopUpCanvas message={popup_message}></PopUpCanvas>
      <div
        className="request__wrapper"
        onKeyDown={(e) => {
          if (e.key === 'Enter') if (checkForm(setPopUpMessage)) send__request(setPopUpMessage);
        }}
      >
        <p className="contacts__requisites-header">Написать нам: </p>
        <div className="request__item-wrapper">
          <h5 className="reuest__label">ФИО</h5>
          <input type="text" className="request__input" id="request__fio" />
        </div>
        <div className="request__item-wrapper">
          <h5 className="reuest__label">Адрес участка</h5>
          <input type="text" className="request__input" id="request__adress" />
        </div>
        <div className="request__item-wrapper">
          <h5 className="reuest__label">Телефон</h5>
          <input
            type="tel"
            className={`request__input tel__input ${isMobileOk ? 'valid' : ''} `}
            placeholder="+7(987)654-3210"
            id="request__mobile"
            onChange={(e) => {
              e.target.value = checkMobile(e);
              setMobileOk(mobile_pattern.test(e.target.value));
            }}
          />
          <span className="validity"></span>
        </div>
        <div className="request__item-wrapper">
          <h5 className="reuest__label">Сообщение</h5>
          <textarea cols={40} className="request__message-input" id="request__message" />
        </div>
        <button
          className="button"
          onClick={() => {
            if (checkForm(setPopUpMessage)) send__request(setPopUpMessage);
          }}
        >
          Отправить
        </button>
      </div>
    </>
  );
}
