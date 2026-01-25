import './popup.scss';

export default function PopUp(props: { message: string }) {
  return (
    <div className="popup__wrapper">
      <h5 className="popup__txt">{props.message}</h5>
      <button className="ok__button">OK</button>
    </div>
  );
}
