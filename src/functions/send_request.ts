import show_popup from './show__popup';
export default async function send__request(setPopUpMessage: Function) {
  const fio = (document.getElementById('request__fio') as HTMLInputElement).value;
  const adress = (document.getElementById('request__adress') as HTMLInputElement).value;
  const mobile = (document.getElementById('request__mobile') as HTMLInputElement).value;
  const message = (document.getElementById('request__message') as HTMLInputElement).value;
  const message_data = {
    mailTo: process.env.MAILTO,
    fio,
    adress,
    mobile,
    message,
  };
  const data = {
    service_id: process.env.SERVICE_ID,
    template_id: process.env.TEMPLATE_ID,
    user_id: process.env.USER_ID,

    template_params: {
      ...message_data,
    },
  };
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      setPopUpMessage('Сообщение отправлено');
      show_popup(true);
      (document.getElementById('request__fio') as HTMLInputElement).value = '';
      (document.getElementById('request__adress') as HTMLInputElement).value = '';
      (document.getElementById('request__mobile') as HTMLInputElement).value = '';
      (document.getElementById('request__message') as HTMLInputElement).value = '';
    } else throw new Error(response.status.toString());
  } catch (e) {
    setPopUpMessage(`Ошибка отправки:${e}`);
    show_popup(true);
  }
}
