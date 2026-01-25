import './popup__canvas.css';
import PopUp from '../PopUp/popup';
import show_popup from '../../functions/show__popup';


export default function PopUpCanvas(props: { message: string }) {
  return (
    <div
      className="popup__canvas"
      id="popup__canvas"
      onClick={() => {
        show_popup(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') show_popup(false);
      }}
    >
      <PopUp message={props.message} />
    </div>
  );
}
