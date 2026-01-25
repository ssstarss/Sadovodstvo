import './payment.css';

export default function Payment() {
  return (
    <div className="payment__wrapper" id="payment__wrapper">
      <h2 className="payment__header">Оплата</h2>
      <h4 className="payment__header-text">Оплата взносов: 50% до 1 июня, 50% до 1 августа</h4>
      <h4 className="payment__header-text">Оплата за электроэнергию до 10 числа каждого месяца.</h4>
      <div className="payment__table">
        <div className="payment__column">
          <p className="payment__requisites-header">Реквизиты:</p>
          <div className="payment__requisites-cell">
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">Наименование:</a>
              <a className="payment__requisites-data">СНТ Сельский строитель</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">ИНН:</a>
              <a className="payment__requisites-data">2225022720</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">р/сч:</a>
              <a className="payment__requisites-data">40703810032170000006</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">Наименование банка:</a>
              <a className="payment__requisites-data">Банк «Уралсиб», г.Новосибирск</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">БИК:</a>
              <a className="payment__requisites-data">045004725</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">корр/сч:</a>
              <a className="payment__requisites-data">30101810400000000725</a>
            </div>
          </div>
        </div>

        <div className="payment__column">
          <p className="payment__requisites-header">Взносы:</p>
          <div className="payment__requisites-cell">
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">Членские взносы: </a>
              <a className="payment__requisites-data">1500 рублей с сотки</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">Целевые взносы: </a>
              <a className="payment__requisites-data">2100 рублей с участка</a>
            </div>
            <div className="payment__requisites-item-wrapper">
              <a className="payment__requisites-name">Электроэнергия: </a>
              <a className="payment__requisites-data">5,8 рублей/кВт</a>
            </div>
            <h5 className="payment_requisites-message-header">
              При заполнении назначения платежа необходимо указать:
            </h5>
            <p className="payment__requisites-message">- ФИО собственника </p>
            <p className="payment__requisites-message">
              - за какой участок и период производится оплата{' '}
            </p>
            <p className="payment__requisites-message">
              - в случае оплаты целевого взноса, указать «Целевой взнос»{' '}
            </p>
            <h5 className="payment_requisites-message-header">Уточнить суммы к оплате можно :</h5>
            <p className="payment__requisites-message">по телефону: +79039488299</p>
            <p className="payment__requisites-message">e-mail: sntss2020@mail.ru</p>
          </div>
        </div>
      </div>

      <div className="qr"></div>
      <h4>QR код для оплаты</h4>
    </div>
  );
}
