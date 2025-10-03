$.ajax({
    url: 'https://ogatomo-systems.microcms.io/api/v1/news',
    type: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-MICROCMS-API-KEY': '3uNQIZuNwAahLtDNKC5HG3fK1ACCZXWVH6HL',
    },
  })
    .done(function (data) {
      let list_body = '';
      $.each(data.contents, function () {
        let date = '';
        let title = '';
        var date1 = new Date(this.publishedAt)
        var month = kt(date1.getMonth()+1)
        date += '<p class="title">' + date1.getFullYear() + '/' + month + '/' + kt(date1.getDay()) + '</p>';
        title += '<p>' + this.title + '</p>';
        list_body += '<div class="card"><div class="card-content">' + date + title + '</div></div>';
      });
      $('#news').html(list_body);
    })
    .fail(function (jqXHR, textStatus, errorThrown) {
      console.log('fail...');
    });

function kt(number){
    if(number < 10) {
        return('0' + number)
    }else{
        return number
    }
}
  