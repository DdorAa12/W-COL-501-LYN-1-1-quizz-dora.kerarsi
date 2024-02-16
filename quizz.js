function rep(elem, val) {
    if (val == 'true') {
        elem.style.backgroundColor = 'green';
    }
    else {
        elem.style.backgroundColor = 'red';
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
                    button.onclick = rep(button, button.value);
                    question.append(button);
                });
            });


        });

})





