function rep(b, val) {
    if (val == 'true') {
        b.style.backgroundColor = 'green';
    }
    else {
        b.style.backgroundColor = 'red';
    }
}

document.addEventListener('DOMContentLoaded', function () {


    let json = fetch('./document.json')
        .then(response => {
            let json = response
            return response.json();
        })
        .then(jsondata => {
            console.log(jsondata);
            jsondata.forEach(element => {
                question = document.createElement('p');
                question.innerHTML = element['question'];
                this.body.append(question);
                reponse = element['reponses'];
                let i = 1;
                reponse.forEach(elem => {
                    button = document.createElement('button');
                    button.innerHTML = elem;
                    button.id = i;
                    if (button.id == element['solution']) {
                        button.value = "true";
                    }
                    else (
                        button.value = "false"
                    )
                    i++
                    question.append(button);
                });
            });





        })
    allrep = document.getElementsByTagName('button');
    allrep = Array(allrep);

    for (let i; i = length.allrep; i--) {
        allrep[i].onclick = function () {
            if (val == 'true') {
                allrep[i].style.backgroundColor = 'green';
            }
            else {
                allrep[i].style.backgroundColor = 'red';
            }

        }
    }


});


