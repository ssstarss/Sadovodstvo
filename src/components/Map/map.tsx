import './map.css';
import { useState } from 'react';

export default function Map() {
  const [isOpen, setOpen] = useState(false);
  return (
    <div
      className="map__wrapper"
      id="map__wrapper"
      onClick={() => {
        setOpen(false);
      }}
    >
      <h2 className="map__header">Карта</h2>
      <div className="map__table">
        <div
          className={`map ${isOpen ? 'open' : ''}`}
          onClick={(e) => {
            setOpen(!isOpen);
            e.stopPropagation();
          }}
        ></div>
        <div className={`yandex__map ${isOpen ? 'open' : ''}`}>
          <iframe
            className="yandex__frame"
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A388569d49228348d947d2c3cc7791d0b82d96faaceb186e855ccfd8a4f5c88ca&amp;source=constructor"
            width="100%"
            height="400"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
