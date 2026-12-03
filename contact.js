const link = document.querySelector('#form-link');
const params = new URLSearchParams(location.search);
const fields = [
  ['entry.183902734', params.get('v')],
  ['entry.464967877', params.get('d')],
].filter(([, value]) => value);
if (fields.length) {
  link.href += '?usp=pp_url&' + fields.map(([name, value]) => name + '=' + encodeURIComponent(value)).join('&');
}
location.replace(link.href);
