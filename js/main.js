
onload = () => {
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");

        const titles = ('I love you dede sayang, tetep sama mamas terus ya sayang, jangan tinggalin mas, mas gamau kehilangan dede sayangg').split('')
        const titleElement = document.getElementById('title');
        let index = 0;

        function appendTitle() {
            if (index < titles.length) {
                titleElement.innerHTML += titles[index];
                index++;
                setTimeout(appendTitle, 300);
            }
        }

        appendTitle();

        clearTimeout(c);
    }, 1000);
};
