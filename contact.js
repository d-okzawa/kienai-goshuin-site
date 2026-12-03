// 公開後は回答者用 URL をこの1か所に入力します。
const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdugP5HzZB6Fmi-izITlqbpiTvq-f_YeGlpPm4ocnnQBnF_Pg/viewform';
if (formUrl) {
  const link = document.querySelector('#form-link');
  link.href = formUrl;
  link.hidden = false;
  document.querySelector('#contact-pending').hidden = true;
}
