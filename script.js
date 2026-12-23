const knowledgeLabel = document.getElementById('knowledgeLabel');
const mentalLabel = document.getElementById('mentalCounter');
const iqMultText = document.getElementById('iqMultText');
const wordsLabel = document.getElementById('wordsLabel');
const bukeWords = document.getElementById('wordText');

let abortion = new AbortController();

const bukeImg = document.getElementById('bukeImg');

const logerBuke = document.getElementById('longer');
let maxWordIncreaser = 0, logerCost = 1;

const superLoge = document.getElementById('superLoge');
const superButton = document.getElementById('superButton');
let maxWordMult = 1, logeNotCalled = true;

const skimmingButton = document.getElementById('skimming'); // the whole button + text
const skimming = document.getElementById('skimmer'); // just the button
let tennotCalled = true;

const autoFinish = document.getElementById('autoComplete'); // the toggle for autocompleting bukes
const toggleAutoF = document.getElementById('toggleComplete'); // the whole switch div
const autoRead = document.getElementById('reader');
let wordsSec = 0, autoCost = 5, autoReading = false, stopReading = true;

const mitosisField = document.getElementById('autoDoubler');
const mitosis = document.getElementById('mitosis');
let homunculusMult = 1, mitNotCalled = true;

const superMitosis = document.getElementById('superMitosis');
const sMitosis = document.getElementById('sMitosis');
let mitosisCost = 500000;

const trueReader = document.getElementById('trueReader');
const trueReaderButton = document.getElementById('trueReaderBut');
let clicks = 0, countClicks = false;

const genius = document.getElementById('genius');
const geniusText = document.getElementById('geniusText');
const geniusButton = document.getElementById('geniusButton');
const geniusTextT = document.getElementById('geniusTextT');
let knowledgeScaler = 0.125, genNotCalled = true;

const accelerateButton = document.getElementById('accelerateButton');
let bukeIQMult = 1, accelerateCost = 75;

const iqTest = document.getElementById('iqTest');
const iqQuestion = document.getElementById('iqQuestion');
const iqTestButton = document.getElementById('iqTestButton');
const iqAnswer = document.getElementById('iqAnswer');
const iqGainBox = document.getElementById('iqGainBox');
const iqGain = document.getElementById('iqGain');
const doubleNegativeQ = document.getElementById('doubleNegativeQ');
const yesornoDouble = document.getElementById('yesornoDouble');
const iqYes = document.getElementById('iqYes');
const iqNo = document.getElementById('iqNo');
let operatorListRaw = ['+', '-'];
const operatorList = {'+': (a,b) => a + b, '-': (a,b) => a - b, '*': (a,b) => a * b};
let rand1 = 0, rand2 = 0, operator, gain = 0; // the random numbers for the equation
function calculate(num1, op, num2)
{
    if (operatorList[op])
    {
        return operatorList[op](num1, num2);
    }
}

let knowledge = 0, mental = 0, words = 0, maxWords = 0, startingWords = 0;
let wordsRead = 1;
let text = [];


function addSeparators(num)
{
    let numArray = num.toString().split(''), residuals;;
    for (let i = 0; i < numArray.length; i++)
    {
        if (numArray[i] == '.')
        {
            residuals = numArray.splice(i, numArray.length-i);
        }
    }
    let numArrayinit = numArray.length;
    if (numArray.length > 3)
    {
        for (let i = numArrayinit - 3; i > 0; i -= 3)
        {
            numArray.splice(i, 0 , " ");
        }
    }
    if (residuals)
    {
        return `${numArray.join('')}${residuals.join('')}`;
    }
    else
    {
        return `${numArray.join('')}`;
    }
}


const brainTrainRaw = [
    'Once upon a time, there was a big tower.',
    'Everybody loved the big tower.',
    'They did happy dances and had fun parties around the tower.',
    'And then they went to bed and had nice cool dreams!',
    'There was once a big bad guy.',
    'He tried to hurt the king but he used his great strength to win.',
    'The king is super strong.',
    'The long train went around town.',
    'A guy with a lady can be a couple.',
    'My mommy and daddy pay for my lunch.',
    'Periods go anywhere I want them to.',
    'Little red riding hood is my favorite book.',
    'Dear diary, hello!',
    'I like to listen to the birds when they go chirp tweet.',
    'I peed my pants. It hurt.',
    'I can’t think?',
    'One who thinks all the time has nothing to think about but thoughts.',
    'The biggest number I know is five billion!',
    'I can count to four.',
    'I am but a leaf, captured in the ever-shifting crossroads of ambivalent wind, drifting across plains of gold and sullen, dry fields.',
    'The quick red fox was browned by the bear.',
    'I am seven years old.',
    'My mommy takes me into the women’s bathroom when I have to pee.',
    'Sonion.',
    'Once my poop was red and it scared me.',
    'The bear had lots of hair.',
    'Who do I pick? Man or bear?',
    'I think my name is thinker.',
    'My sandwich is stinky.',
    'The cat sat on a mat.',
    'There were too many people in my house.',
    'There can’t be three!',
    'The orange juice is yummy.',
    'Dear mommy and daddy, I love you.',
    'They asked if I was seven, but I said I am four! I am very smart.',
    'Their last hope is dead.',
    'I think I eated a bug!',
    'The apple fell out of the tree and hit me on the knee.',
    'Over there, a pear!',
    'I rhyme rhyme with lime. It is time to crime.',
    'Well…I don’t poop my pants anymore…',
    'I grew thirty pounds taller today!',
    'I like to think that the birds are flying high tonight.',
    'I am the tree person and I speak for the trees and the trees speak for me and give me back massages in exchange for my services.',
    'Once…twice…three times…it happened.',
    'There was once a tall alpha and she ruled the world.',
    'I hope that that that had had anguish in the past has peas in the present.',
    'Once upon a time there was a wizard and they were casting spells. They casted fireball and mud splash and greasy fingers and toenail remover. The wizard was fighting an evil dragon, and the spells weren’t working! The dragon regrew its toenails, it didn’t have fingers, it burned the mud, and the fire didn’t do anything to it! Then the wizard cast their most powerful spell, thinker, and the evil dragon got trapped in its thoughts and turned into stone. The day was saved and the wizard went back to their tower to go to sleep. Hooray!',
    'My favorite type of hat is a bucket.',
    'It may not seem like a hat, but it really is.',
    'Buckets make you very safe when you wear them because they keep all of the dangerous things from hitting you on the head.',
    'They also look cool because no one else wears buckets…they are very special.',
    'I fill people’s buckets with water.',
];

const startingDict = ['Once', 'There', 'The', 'A', 'I','My', 'Everybody', 'They', 'And', 'He', 'Periods', 'Little', 'Dear', 'One', 'Sonion', 'Who', 'Man', 'It', 'Their', 'Well', 'Then', 'My', 'Buckets', ];

//let startingDict2 = []; this can come back at a later date

//for (let i = 0; i < brainTrainRaw.length; i++)
//{
   // startingDict2.push(brainTrainRaw[i].split(/\s+|([^\w\s'’-])/).filter(Boolean).slice(0, 2).join(' '));
   // console.log(startingDict2);
//}

class MarkovGenerator
{
    constructor(context){
        this.context = context;
        this.chain = {};
    }

    train(data)
    {
        const brainTrain = data.join(' ').trim().split(/\s+|([^\w\s'’-])/).filter(Boolean);
        console.log(brainTrain);
        for (let i = 0; i < (brainTrain.length - this.context); i++)
        {
            const section = brainTrain.slice(i, i + this.context).join(' ');
            const nextWord = brainTrain[i + this.context];
            if (!this.chain[section])
            {
                this.chain[section] = [];
            }
            this.chain[section].push(nextWord);
        }
    }

    writeText(root, length)
    {
        let words = root.trim().split(/\s+/);
        while (words.length < length)
        {
            const context = words.slice(-this.context).join(' ');
            let possibilities = this.chain[context];
            if (context == words[words.length-2] && context == words[words.length-3])
            {
                possibilities = possibilities.filter(word => word != context);
            }
            if (!possibilities || possibilities.length === 0)
            {
                words.push(startingDict[Math.floor(Math.random() * startingDict.length)]);
                console.log(possibilities);
                console.log(context);
                console.log(words);
                continue;
            }
            words.push(possibilities[Math.floor(Math.random() * possibilities.length)]);
            console.log(possibilities);
            console.log(context);
            console.log(words);
        }
        while (words[words.length-1] != '.' && words[words.length-1] != '!' && words[words.length-1] != '?')
        {
            const context = words.slice(-this.context).join(' ');
            let possibilities = this.chain[context];
            if (context == words[words.length-2] && context == words[words.length-3])
            {
               possibilities = possibilities.filter(word => word != context);
            }
            if (!possibilities || possibilities.length === 0)
            {
                words.push(startingDict[Math.floor(Math.random() * startingDict.length)]);
                console.log(possibilities);
                console.log(context);
                console.log(words);
                continue;
            }
            words.push(possibilities[Math.floor(Math.random() * possibilities.length)]);
            console.log(possibilities);
            console.log(context);
            console.log(words);
        }
        for (let i = 0; i < words.length; i++)
        {
            if (words[i] == '.' || words[i] == ',' || words[i] == '!' || words[i] == '?' || words[i] == '…')
            {
                words[i-1] += words[i];
                words.splice(i, 1);
            }
        }
        return words;
    }
}

const thinker = new MarkovGenerator(1);
thinker.train(brainTrainRaw);


let costParam = (1 + Math.floor(mental/50));
iqTestButton.addEventListener('click', () => {
    if (!(knowledge < 10*costParam))
    {
        iqGainBox.style.display = 'none';
        iqTestButton.style.display = 'none';
        rand1 = Math.round(Math.random() * mental);
        rand2 = Math.round(Math.random() * mental);
        operator = operatorListRaw[Math.floor(Math.random() * operatorListRaw.length)];
        iqTest.style.display = 'block';
        iqQuestion.innerHTML = `${addSeparators(rand1)} ${operator} ${addSeparators(rand2)}`;
        knowledge = parseFloat((knowledge - 10*costParam).toFixed(3));
        mental = mental - costParam;
        mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; 
        iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`;
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
        iqAnswer.addEventListener('keydown', answerChecker);
    }
})

function answerChecker(event)
{
    if (event.key === "Enter" && iqAnswer.valueAsNumber == calculate(rand1, operator, rand2))
    {
        gain = Math.round(costParam + Math.random()*(rand1.toString().length + rand2.toString().length) * Math.pow(2, Math.pow(mental, 0.15)));;
        iqGainBox.style.display = 'block';
        iqGain.innerHTML = `+${addSeparators(gain)} IQ!`;
        iqTest.style.display = 'none';
        iqAnswer.removeEventListener('keydown', answerChecker);
        iqAnswer.value = "";
        doubleNegativeQ.style.display = 'block';
        yesornoDouble.style.display = 'block';
        iqYes.addEventListener('click', yesDouble);
        iqNo.addEventListener('click', noDouble);
    }
    else if (event.key === "Enter")
    {
        iqGainBox.style.display = 'block';
        iqGain.innerHTML = `Wrong! +0 IQ!`;
        mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; 
        iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`;
        iqTest.style.display = 'none';
        iqAnswer.removeEventListener('keydown', answerChecker);
        iqAnswer.value = "";
        iqTestButton.style.display = 'block';
        costParam = (1 + Math.floor(mental/50));
        if (costParam < 1)
        {
            costParam = 1;
        }
        iqTestButton.innerHTML = `${addSeparators(10*costParam)} Knowledge, ${addSeparators(costParam)} IQ!`;
    }
}

function yesDouble()
{
    iqNo.removeEventListener('click', noDouble);
    iqYes.removeEventListener('click', yesDouble);
    doubleNegativeQ.style.display = 'none';
    yesornoDouble.style.display = 'none';
    iqGainBox.style.display = 'none';
    operatorListRaw.push('*');
    operator = operatorListRaw[Math.floor(Math.random() * operatorListRaw.length)];
    if (operator == '*')
    {
        rand1 = Math.round(Math.random() * 100);
        rand2 = Math.round(Math.random() * 100);
    }
    else
    {
        rand1 = Math.round(Math.random() * mental*100);
        rand2 = Math.round(Math.random() * mental*100);
    }
    if (Math.floor(Math.random() * 2) == 1)
    {
        rand1 = rand1 * -1;
    }
    if (Math.floor(Math.random() * 2) == 1)
    {
        rand2 = rand2 * -1;
    }
    iqTest.style.display = 'block';
    iqQuestion.innerHTML = `${addSeparators(rand1)} ${operator} ${addSeparators(rand2)}`;
    iqAnswer.addEventListener('keydown', doubleAnswer);
}   
function doubleAnswer(event)
{
    if (event.key === "Enter" && iqAnswer.valueAsNumber == calculate(rand1, operator, rand2))
    {
        mental = mental + 3*gain;
        iqGainBox.style.display = 'block';
        iqGain.innerHTML = `+${addSeparators(3*gain)} IQ!`;
        mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; 
        iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`;
        iqTest.style.display = 'none';
        operatorListRaw.pop();
        iqAnswer.removeEventListener('keydown', doubleAnswer);
        iqAnswer.value = "";
        iqTestButton.style.display = 'block';
        costParam = (1 + Math.floor(mental/50));
        if (costParam < 1)
        {
            costParam = 1;
        }
        iqTestButton.innerHTML = `${addSeparators(10*costParam)} Knowledge, ${addSeparators(costParam)} IQ!`;
    }
    else if (event.key === "Enter")
    {
        mental = mental - 3*gain;
        iqGainBox.style.display = 'block';
        iqGain.innerHTML = `Wrong! -${addSeparators(3*gain)} IQ!`;
        mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; 
        iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`;
        iqTest.style.display = 'none';
        operatorListRaw.pop();
        iqAnswer.removeEventListener('keydown', doubleAnswer);
        iqAnswer.value = "";
        iqTestButton.style.display = 'block';
        costParam = (1 + Math.floor(mental/50));
        if (costParam < 1)
        {
            costParam = 1;
        }
        iqTestButton.innerHTML = `${addSeparators(10*costParam)} Knowledge, ${addSeparators(costParam)} IQ!`;
    }
}

function noDouble()
{
    iqYes.removeEventListener('click', yesDouble);
    iqNo.removeEventListener('click', noDouble);
    doubleNegativeQ.style.display = 'none';
    yesornoDouble.style.display = 'none';
    mental += gain;
    mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; 
    iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`;
    iqTestButton.style.display = 'block';
    costParam = (1 + Math.floor(mental/50));
    if (costParam < 1)
    {
        costParam = 1;
    }
    iqTestButton.innerHTML = `${addSeparators(10*costParam)} Knowledge, ${addSeparators(costParam)} IQ!`;
}


logerBuke.addEventListener('click', () => {
    if (!(knowledge < logerCost))
    {
        knowledge = parseFloat((knowledge - logerCost).toFixed(3));
        maxWordIncreaser += 50;
        logerCost = parseFloat((logerCost * 1.5).toFixed(3));
        logerBuke.innerHTML = `${addSeparators(logerCost)} Knowledge!`;
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
    }
})

superLoge.addEventListener('250k', () => {
    superLoge.style.display = 'block';
    superButton.addEventListener('click', () => {
        if (!(knowledge < 1000000))
        {
            maxWordMult++;
            knowledge = parseFloat((knowledge - 1000000).toFixed(3));
            knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
            superLoge.remove();
        }
    })
})

skimmingButton.addEventListener('10iq', () => {
    skimmingButton.style.display = 'block';
    skimming.addEventListener('click', () => {
        if (!(knowledge < 15))
        {
            wordsRead++;
            knowledge = parseFloat((knowledge - 15).toFixed(3));
            knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
            skimmingButton.remove();
        }
    })
})

autoRead.addEventListener('click', () => {
    if (!(knowledge < autoCost))
        {
            if (!autoReading)
            {
                homunculusReading();
                autoReading = true;
                toggleAutoF.style.display = 'block';
            }
            wordsSec++;
            knowledge = parseFloat((knowledge - autoCost).toFixed(3));
            autoCost = parseFloat((Math.pow(5, Math.pow(1.5, Math.sqrt(wordsSec)))).toFixed(3));
            autoRead.innerHTML = `${addSeparators(autoCost)} Knowledge!`;
            knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
        } 
})
autoFinish.addEventListener('click', () => {
    stopReading = !stopReading;
})
function homunculusReading()
{
    if (!stopReading)
    {
        reading((wordsSec*homunculusMult));
    }
    else if (words > (wordsSec*homunculusMult))
    {
        reading((wordsSec*homunculusMult));
    }
    else
    {
        reading(words - 1);
    }
    setTimeout(homunculusReading, 1000);
}

mitosisField.addEventListener('100iq', () => {
    mitosisField.style.display = 'block';
    mitosis.addEventListener('click', () => {
        if (!(knowledge < 5000))
        {
            homunculusMult++;
            knowledge = parseFloat((knowledge - 5000).toFixed(3));
            knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
            mitosisField.remove();
        }
    })
})

superMitosis.addEventListener('1000iq', () => {
    superMitosis.style.display = 'block';
    sMitosis.addEventListener('click', () => {
        if (!(knowledge < mitosisCost))
        {
            homunculusMult *= 2;
            knowledge = parseFloat((knowledge - mitosisCost).toFixed(3));
            sMitosis.innerHTML = `${addSeparators(mitosisCost)} Knowledge!`;
            knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
            mitosisCost *= 100;
        }
    })
})

trueReaderButton.addEventListener('click', () => {
    if (!(knowledge < 100))
    {
        countClicks = true;
        knowledge = parseFloat((knowledge - 100).toFixed(3));
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
        trueReader.remove();
    }
})

genius.addEventListener('300iq', () => {
    genius.style.display = 'block';
    geniusButton.addEventListener('click', geniusScaler);
})
function geniusScaler()
{
   if (!(knowledge < 100000))
    {
        knowledgeScaler = 0.2;
        knowledge = parseFloat((knowledge - 100000).toFixed(3));
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
        geniusButton.removeEventListener('click', geniusScaler);
        geniusTextT.innerText = "Super Genius";
        geniusButton.innerHTML = `10 000 000 Knowledge!`;
        geniusButton.addEventListener('click', superGeniusScaler);
    } 
}
function superGeniusScaler()
{
    if (!(knowledge < 10000000))
    {
        knowledgeScaler = 0.245;
        knowledge = parseFloat((knowledge - 10000000).toFixed(3));
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
        geniusButton.removeEventListener('click', superGeniusScaler);
        genius.remove();
    } 
}

accelerateButton.addEventListener('click', () => {
    if (!(knowledge < accelerateCost))
    {
        bukeIQMult++;
        knowledge = parseFloat((knowledge - accelerateCost).toFixed(3));
        accelerateCost = parseFloat((Math.pow(75, Math.pow(1.45, Math.pow(bukeIQMult, 2/3)))).toFixed(3));
        accelerateButton.innerHTML = `${addSeparators(accelerateCost)} Knowledge!`;
        knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
    }
})


function reading(amount) 
{
    for (i = 0; i < amount; i++)
    {
        text[startingWords-words] = `<span style = "color: #b9b285ff;">${text[startingWords-words]}</span>`;
        words -= 1;
    }
    wordsLabel.innerHTML = `There are ${words} words left in this Buke.`;
    bukeWords.innerHTML = `${text.join(' ')}`;
    if (words < 1) {knowledge = parseFloat((knowledge + ((Math.pow(startingWords,Math.pow(1.08,Math.pow(startingWords,knowledgeScaler)))/100) * (1 + (mental/10)))).toFixed(3)); knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`; mental += bukeIQMult; mentalLabel.innerHTML = `${addSeparators(mental)} IQ`; iqMultText.innerHTML = `Knowledge gain is being multiplied by ${addSeparators(1+mental/10)}`; abortion.abort(); abortion = new AbortController(); newBuke();}
}

function newBuke()
{
    if (knowledge > 250000 && logeNotCalled)
    {
        superLoge.dispatchEvent(new Event ('250k'));
        logeNotCalled = false;
    }
    if (mental > 9 && tennotCalled) 
    {
        skimmingButton.dispatchEvent(new Event('10iq'));
        tennotCalled = false;
    }
    if (mental > 99 && mitNotCalled)
    {
        mitosisField.dispatchEvent(new Event('100iq'));
        mitNotCalled = false;
    }
    if (mental > 299 && genNotCalled)
    {
        genius.dispatchEvent(new Event('300iq'));
        genNotCalled = true;
    }
    if (mental > 999 && superMitosis.style.display == 'none')
    {
        superMitosis.dispatchEvent(new Event ('1000iq'));
    }


    if (knowledge < 0)
    {
        knowledge = 0;
    }

    costParam = (1 + Math.floor(mental/50));
    if (costParam < 1)
    {
        costParam = 1;
    }
    maxWords = (100 + maxWordIncreaser) * maxWordMult;
    words = Math.round(Math.random() * maxWords) + 1;
    
    text = thinker.writeText(startingDict[Math.floor(Math.random() * startingDict.length)], words);
    words = text.length;
    startingWords = words;

    knowledgeLabel.innerHTML = `You have ${addSeparators(knowledge)} knowledge!`;
    wordsLabel.innerHTML = `There are ${addSeparators(words)} words left in this Buke.`;
    bukeWords.innerHTML = `${text.join(' ')}`;

    iqTestButton.innerHTML = `${addSeparators(10*costParam)} Knowledge, ${addSeparators(costParam)} IQ!`;

    bukeImg.addEventListener('click', () => { 
        reading(wordsRead); 
        if (countClicks)
        {
            clicks++;
            if (clicks % 200 == 0)
            {
                wordsRead++;
            }
        }
    }, {signal: abortion.signal});
}

newBuke();