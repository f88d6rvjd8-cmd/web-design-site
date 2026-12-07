// Practice site only: the booking form checks the details, then shows a message.
// Nothing is sent anywhere. On a real site, the request would go to the firm by email or text.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('book');
  if (!form) return;
  var result = form.querySelector('.form-result');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      result.textContent = 'Please fill in your pickup, drop-off, date, time, name and mobile number.';
      result.className = 'form-result error';
      var firstBad = form.querySelector(':invalid');
      if (firstBad) firstBad.focus();
      return;
    }
    result.textContent = 'Thanks! On a real site, your request would now go to the office, and they would text you to confirm. This practice site doesn\'t send anything.';
    result.className = 'form-result ok';
  });
});
