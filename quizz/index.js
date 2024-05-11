window.addEventListener('load', () => {
    document.body.style.background= 'black';
    let r;
    fetch('./document.json')
        .then((response) => response.json())
        .then((body) => {
            return r = body
        })
        .then((r) => {
            quizz(0, r, 0)
        })
})


function quizz(index, obj, pts) {
    console.log(pts)
    const pass = document.createElement('button')
    pass.innerHTML = 'suivant'
    pass.addEventListener('click', () => {
        index++
        if (localStorage.getItem('reponse') == 'true') {
            console.log('bravo')
            localStorage.setItem('count', pts++)

        } else {
            console.log('gros null')
        }
        quizz(index, obj, pts)
        div.remove()
    })
    pass.style.margin = '14' + 'px'

    let question = JSON.parse(JSON.stringify(obj[index].question))
    let div = document.createElement('div');
    let titre = document.createElement('h2');
    titre.innerHTML = question;
    titre.style.color = 'red'
    div.append(titre)
    document.body.append(div)
    obj[index].reponses.forEach(element => {
        let button = document.createElement('button');
        button.addEventListener('click', () => {
            if (Object.values(obj[index].reponses).indexOf(element) == obj[index].solution) {
                localStorage.setItem('reponse', 'true')
            }
            else {
                localStorage.setItem('reponse', 'false')
            }

        })
        button.style.margin = '5' + 'px'

        div.style.position = "fixed";
        div.style.top = "50%";
        div.style.left = "50%";
        div.style.transform = "translate(-50%, -50%)";
        div.style.textAlign = "center";
        div.style.background = "white"
        div.style.borderRadius = '20px'
        div.append(button)
        button.innerHTML = element;


    })
    if (index == obj.length - 1) {
        console.log('fin')
        div.remove();
        let e = document.createElement('h1');
        e.innerHTML = "Vous avez " + localStorage.getItem('count');
        e.style.textAlign = "center";
        e.style.color = "white"
        document.body.append(e);
        return;
    }
    div.append(pass)

}
