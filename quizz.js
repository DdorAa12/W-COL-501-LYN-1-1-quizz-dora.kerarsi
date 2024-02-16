document.addEventListener('DOMContentLoaded', function () {
    let json = fetch('./document.json')
        .then(response => {
            let json = response
            return response.json();
        })
        .then(jsondata => {

            jsondata.forEach(element => {
                question = document.createElement('h2');
                question.innerHTML = element['question'];
                this.body.append(question);
                reponse = element['reponses'];
                let i = 0;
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


        });

    allrep = document.getElementsByTagName('button');
    tab = Array(allrep);
    console.log(tab);
    tab.forEach(element => {
        console.log('test');
        element.addEventListener('click', function () {
            if (element.value == true) {
                element.style.backgroundColor = 'green';
            }
            else {
                element.style.backgroundColor = 'red';
            }
        })

    })


})



