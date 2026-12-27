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
    'Well … I don’t poop my pants anymore …',
    'I grew thirty pounds taller today!',
    'I like to think that the birds are flying high tonight.',
    'I am the tree person and I speak for the trees and the trees speak for me and give me back massages in exchange for my services.',
    'Once … twice … three times … it happened.',
    'There was once a tall alpha and she ruled the world.',
    'I hope that that that had had anguish in the past has peas in the present.',
    'Once upon a time there was a wizard and they were casting spells. They casted fireball and mud splash and greasy fingers and toenail remover. The wizard was fighting an evil dragon, and the spells weren’t working! The dragon regrew its toenails, it didn’t have fingers, it burned the mud, and the fire didn’t do anything to it! Then the wizard cast their most powerful spell, thinker, and the evil dragon got trapped in its thoughts and turned into stone. The day was saved and the wizard went back to their tower to go to sleep. Hooray!',
    'My favorite type of hat is a bucket.',
    'It may not seem like a hat, but it really is.',
    'Buckets make you very safe when you wear them because they keep all of the dangerous things from hitting you on the head.',
    'They also look cool because no one else wears buckets … they are very special.',
    'I fill people’s buckets with water.',
];

const startingDict = ['Once', 'There', 'The', 'A', 'I','My', 'Everybody', 'They', 'And', 'He', 'Periods', 'Little', 'Dear', 'One', 'Sonion', 'Who', 'Man', 'It', 'Their', 'Well', 'Then', 'My', 'Buckets', ];

//let startingDict2 = []; this can come back at a later date

//for (let i = 0; i < brainTrainRaw.length; i++)
//{
   // startingDict2.push(brainTrainRaw[i].split(/\s+|([^\w\s'’-])/).filter(Boolean).slice(0, 2).join(' '));
   // console.log(startingDict2);
//}

class wordSplitter {
    constructor() {
        this.merges = [];
        this.vocab = new Set(['<PAD>', '<BOS>']); // set means that repeats get deleted; pad is id 0
        this.chartoID = {}; // list of each indice as IDs
        this.IDtochar = {}; // reverse of above
    }

    train(text, numMerges = 10) {
        let words = text.join(" ").trim().split(/\s+/).filter((w) => w.length > 0).map((word) => [...word.split(""), "</w>"]);
        words.forEach((word) => word.forEach((char) => this.vocab.add(char))); // adds each character to the vocab set

        for (let merge = 0; merge < numMerges; merge++)
        {
            const pairCounts = new Map(); // a map is freaky so look it up if you need it
            for (const word of words)
            {
                for (let i = 0; i < word.length - 1; i++)
                {
                    const pair = `${word[i]}\u0000${word[i+1]}`;
                    pairCounts.set(pair, (pairCounts.get(pair) || 0) + 1); // gets all pairs and the amount of times they appear
                }
            }
            if (pairCounts.size == 0) break;

            let bestPair = null;
            let maxCount = 0;
            for (const [pair, count] of pairCounts.entries())
            {
                if (count > maxCount)
                {
                    maxCount = count;
                    bestPair = pair;
                }
            }
            if (maxCount < 2) break;

            const [first, second] = bestPair.split('\u0000');
            const mergedSubword = first + second;
            this.merges.push([first, second]); // notes down the merged characters
            this.vocab.add(mergedSubword); // adds the merge to the vocab set
            words = words.map((word) => this.mergePair(word, first, second)); // merges any pair of characters identified as a merge
        }
        const vocabList = Array.from(this.vocab);
        vocabList.forEach((item, index) => { this.chartoID[item] = index; this.IDtochar[index] = item; }); // logs the id of each item and item for each id in order
    }

    mergePair(word, first, second){ // merges adjacent characters
        const modifiedWord = [];
        let i = 0;
        while (i < word.length)
        {
            if (i < word.length - 1 && word[i] == first && word[i+1] == second) // checks if the indices are first and second
            {
                modifiedWord.push(first + second);
                i+=2;
            }
            else{ modifiedWord.push(word[i]); i++; } // just adds the character if not the pair
        }
        return modifiedWord;
    }

    merge(text){ // merges any pairs it can identify
        if (Array.isArray(text))
        {
            text = text.join(" ");
        }
        const words = text.trim().split(/\s+/).map((word) => [...word.split(""), "</w>"]);
        const mergedChars = [];
        for (let word of words)
        {
            for (const [first, second] of this.merges)
            {
                word = this.mergePair(word, first, second);
            }
            mergedChars.push(...word);
        }
        return mergedChars;
    }

    encodeIDs(text, addBOS = true) 
    {
        const bosID = this.chartoID['<BOS>'];
        if (Array.isArray(text))
        {
            text = text.join(" ");
        }
        const words = text.trim().split(/\s+/).filter((w) => w.length > 0).map((word) => [...word.split(""), "</w>"]);
        const ids = addBOS ? [bosID] : [];
        for (let word of words)
        {
            for (const [first, second] of this.merges)
            {
                word = this.mergePair(word, first, second);
            }
            for (const token of word)
            {
                const id = this.chartoID[token];
                if (id != undefined)
                {
                    ids.push(id);
                    if (addBOS && (token.endsWith(".</w>") || token.endsWith("!</w>") || token.endsWith("?</w>")))
                    {
                        ids.push(bosID);
                    }
                }
            }
        }
        if (addBOS && ids[ids.length - 1] == bosID)
        {
            ids.pop();
        }
        return ids; // merges pairs and turns them into ids
    }

    decodeIDs(ids)
    {
        return ids.filter((id) => id != this.chartoID['<PAD>'] && this.chartoID['<BOS>']).map((id) => this.IDtochar[id]).join("").replace(/<\/w>/g, " ").trim(); // turns ids into items and joins them together
    }
}

class neuronsFiring {
    constructor(vocabSize, maxContext = 8, embedSize = 4, numHeads = 2, neurons = 16, learningRate = 0.05){
        this.vocabSize = vocabSize;
        this.maxContext = maxContext;
        this.embedSize = embedSize; // the amount of numbers each ID gets
        this.numHeads = numHeads;
        this.neurons = neurons;
        this.learningRate = learningRate;

        this.embedTable = this.randomMatrix(vocabSize, embedSize); // gives each ID (row) a vector of embedSize nums
        this.posEmbed = this.randomMatrix(maxContext, embedSize); // gives each row as the position of the ID
        //self attention weights
        this.queries = this.randomMatrix(embedSize, embedSize); 
        this.keys = this.randomMatrix(embedSize, embedSize); 
        this.values = this.randomMatrix(embedSize, embedSize); 

        this.inputEmbeds = this.randomMatrix(embedSize, neurons); // one row for each embed, one column for each neuron
        this.initialBias = new Array(neurons).fill(0); // initial biases
        this.neuronMatrix = this.randomMatrix(neurons, embedSize); // one row for each neuron, col for each embed
        this.middleBias = new Array(vocabSize).fill(0); // the middle biases for each "word"
        this.outputMatrix = this.randomMatrix(embedSize, vocabSize); // one row for each embed, col for each ID
        this.outputBias = new Array(vocabSize).fill(0); // output biases
    }

    randomMatrix(rows, cols) // makes a matrix with a bunch of small numbers
    {
        let array = [];
        for (let j = 0; j < rows; j++)
        {
            let randomNums = [];
            for (let n = 0; n < cols; n++)
            {
                randomNums.push((Math.random() - 0.5) * 0.5); // small random number
            }
            array.push(randomNums);
        }
        return array;
    }

    softmax(nums) // turns nums into proportions
    {
        const max = Math.max(...nums); // finds the max number from the input
        const exps = nums.map((x) => Math.exp(x-max)); // makes each value e^(val-max) to make everything positive and exaggerate higher scores
        const sum = exps.reduce((a, b) => a+b, 0); // adds up all the new values
        return exps.map((e) => e / sum); // turns each value into a proportion from 0 - 1
    }

    multVec(vec, matrix) // multiplying a vector by a matrix (literally)
    {
        const output = new Array(matrix[0].length).fill(0);
        for (let i = 0; i < vec.length; i++)
        {
            for (let n = 0; n < matrix[0].length; n++)
            {
                output[n] += vec[i] * matrix[i][n];
            }
        }
        return output;
    }

    prediction(contextIDs, temperature = 1, repPenalty = 1.2) // predicts the probability distribution for the next "word"
    {
        const ids = contextIDs.slice(-this.maxContext);
        const idAmount = ids.length;
        const embedAmount = this.embedSize;
        const numHeads = this.numHeads;
        const headSize = embedAmount / numHeads;
        const scale = Math.sqrt(headSize);

        const posOffset = this.maxContext - idAmount;
        const embeds = ids.map((id, pos) => this.embedTable[id].map((val, pos2) => val + this.posEmbed[posOffset + pos][pos2]));
        const lastQuery = this.multVec(embeds[idAmount-1], this.queries);
        const key = embeds.map((x) => this.multVec(x, this.keys));
        const value = embeds.map((x)=> this.multVec(x, this.values));

        const contextVec = new Array(embedAmount).fill(0);
        const allAttnWeights = new Array(numHeads);
        for (let h = 0; h < numHeads; h++)
        {
            const offset = h * headSize;
            const scores = new Array(idAmount);
            for (let t = 0; t < idAmount; t++)
            {
                if (ids[t] == 0) 
                {
                    scores[t] = -1e9;
                    continue;
                }
                let dot = 0;
                for (let d = 0; d < headSize; d++) dot += lastQuery[offset + d] * key[t][offset + d]; // get the dot product (?)
                scores[t] =  dot/scale;
            }
            const headWeights = this.softmax(scores);
            allAttnWeights[h] = headWeights;
            for (let i = 0; i < idAmount; i++)
            {
                const w = headWeights[i];
                for (let d = 0; d < headSize; d++)
                {
                    contextVec[offset + d] += w * value[i][offset + d]; // attention layer output
                }
            }
        }

        const attnOut = contextVec.map((val, d) => val + embeds[idAmount-1][d]); // true output modified by initial values

        const neuronLayer = new Array(this.neurons); // hidden layer
        for (let i = 0; i < this.neurons; i++)
        {
            let sum = this.initialBias[i];
            for (let n = 0; n < embedAmount; n++)
            {
                sum += attnOut[n] * this.inputEmbeds[n][i]; // multiplies inputs by weights and sums them
            }
            neuronLayer[i] = Math.tanh(sum); // puts the nums from -1 to 1
        }

        const outputs = new Array(embedAmount);
        for (let n = 0; n < embedAmount; n++)
        {
            let sum = this.middleBias[n];
            for (let i = 0; i < this.neurons; i++)
            {
                sum += neuronLayer[i] * this.neuronMatrix[i][n]; // outputBias + input*output => final weight
            }
            outputs[n] = sum;
        }
        const blockOutput = attnOut.map((val, d) => val + outputs[d]); // combines attnOut and outputs
        const trueOutputs = new Array(this.vocabSize).fill(0);
        for (let i = 0; i < this.vocabSize; i++)
        {
            let sum = this.outputBias[i];
            for (let n = 0; n < embedAmount; n++)
            {
                sum += blockOutput[n] * this.outputMatrix[n][i];
            }
            trueOutputs[i] = sum / Math.max(temperature, 1e-5);
        }

        for (const pastID of ids.slice(-8))
        {
            if (pastID <= 1) continue; 
            if (trueOutputs[pastID] > 0)
            {
                trueOutputs[pastID] /= repPenalty;
            }
            else
            {
                trueOutputs[pastID] *= repPenalty;
            }
        }

        const probs = this.softmax(trueOutputs);
        return { ids, embeds, lastQuery, key, value, allAttnWeights, attnOut, neuronLayer, blockOutput, probs }; // returns everything
    }

    sample(probs, k = 10, p = 0.9, minP = 0.08)
    {
        let sorted = probs.map((prob, id) => ({ id, prob })).sort((a, b) => b.prob - a.prob); // sorts the probs high - low
        const topProb = sorted[0].prob;
        sorted = sorted.filter((item) => item.prob >= topProb * minP);
        if (k > 0 && k < sorted.length)
        {
            sorted = sorted.slice(0, k);
        }
        
        const nucleus = [];
        let cumulative = 0;
        for (const item of sorted)
        {
            nucleus.push(item);
            cumulative += item.prob;
            if (cumulative >= p)
            {
                break;
            }
        }
        
        const threshold = Math.random() * cumulative;
        let sum = 0;
        for (const item of nucleus)
        {
            sum += item.prob;
            if (threshold < sum)
            {
                return item.id;
            }
        }
        return nucleus[nucleus.length - 1].id;
    }

    trainOnce(contextIDs, targetID)
    {
        const { ids, embeds, lastQuery, key, value, allAttnWeights, attnOut, neuronLayer, blockOutput, probs } = this.prediction(contextIDs); // get all the variables
        const idAmount = ids.length;
        const embedAmount = this.embedSize;
        const scale = Math.sqrt(embedAmount);
        
        const lossNums = [...probs];
        lossNums[targetID] -= 1; // essentially the derivative of the probs, telling how they should change (positive means decrease, negative increase)
        
        const dBlockOutput = new Array(embedAmount).fill(0);
        for (let d = 0; d < embedAmount; d++)
        {
            for (let i = 0; i < this.vocabSize; i++)
            {
                dBlockOutput[d] += lossNums[i] * this.outputMatrix[d][i];
                this.outputMatrix[d][i] -= this.learningRate * blockOutput[d] * lossNums[i]; // adjusts output weights
            }
        }
        for (let i = 0; i < this.vocabSize; i++)
        {
            this.outputBias[i] -= this.learningRate * lossNums[i]; // adjusts output biases
        }

        const dOutputs = [...dBlockOutput];
        const dAttnOut = [...dBlockOutput]; // starts equal
        const dLayer = new Array(this.neurons).fill(0); // how the neuronLayer and neuronOutput should change weights
        for (let i = 0; i < this.neurons; i++)
        {
            for (let n = 0; n < embedAmount; n++)
            {
                dLayer[i] += dOutputs[n] * this.neuronMatrix[i][n]; // multiplies the change by the output
                this.neuronMatrix[i][n] -= this.learningRate * neuronLayer[i] * dOutputs[n]; // changes output weighting based off learningRate, the hidden layer, and the desired change
            }
        }
        for (let i = 0; i < embedAmount; i++)
        {
            this.middleBias[i] -= this.learningRate * dOutputs[i]; // changes the output bias based on learningRate and desired change
        }

        for (let i = 0; i < this.neurons; i++)
        {
            const dneuronInput = dLayer[i] * (1 - neuronLayer[i] * neuronLayer[i]); // the derivative of the input weights
            for (let n = 0; n < embedAmount; n++)
            {
                dAttnOut[n] += dneuronInput * this.inputEmbeds[n][i]; // gets the change for each embed num
                this.inputEmbeds[n][i] -= this.learningRate * attnOut[n] * dneuronInput; // changes the input weights for the inputted text
            }
            this.initialBias[i] -= this.learningRate * dneuronInput; // changes initial bias
        }

        const dContext = [...dAttnOut];
        const dEmbeds = Array.from({ length:idAmount }, () => new Array(embedAmount).fill(0));
        for (let d = 0; d < embedAmount; d++)
        {
            dEmbeds[idAmount - 1][d] += dAttnOut[d]; 
        }
        // backpropogating through attention vars
        const numHeads = this.numHeads;
        const headSize = embedAmount / numHeads;
        const headScale = Math.sqrt(headSize);

        const dLastQuery = new Array(embedAmount).fill(0);
        const dKey = Array.from({ length:idAmount }, () => new Array(embedAmount).fill(0));
        const dValue = Array.from({ length:idAmount }, () => new Array(embedAmount).fill(0));
        for (let h = 0; h < numHeads; h++)
        {
            const offset = h * headSize;
            const headWeights = allAttnWeights[h];
            const dAttn = new Array(idAmount).fill(0);
            for (let i = 0; i < idAmount; i++)
            {
                for (let d = 0; d < headSize; d++)
                {
                    dAttn[i] += dContext[offset + d] * value[i][offset + d];
                    dValue[i][offset + d] = dContext[offset + d] * headWeights[i];
                }
            }

            let dotAttn = 0;
            for (let t = 0; t < idAmount; t++)
            {
                dotAttn += headWeights[t] * dAttn[t];
            }
            for (let i = 0; i < idAmount; i++)
            {
                const dScore = headWeights[i] * (dAttn[i] - dotAttn); // desired change in scores
                const ds = dScore / headScale;
                for (let d = 0; d < headSize; d++)
                {
                    dLastQuery[offset + d] += ds * key[i][offset + d];
                    dKey[i][offset + d] = ds * lastQuery[offset + d];
                }
            }
        }
        for (let i = 0; i < embedAmount; i++)
        {
            for (let d = 0; d < embedAmount; d++)
            {
                dEmbeds[idAmount - 1][i] += dLastQuery[d] * this.queries[i][d];
                this.queries[i][d] -= this.learningRate * embeds[idAmount - 1][i] * dLastQuery[d]; // changes query matrix
            }
        }
        for (let t = 0; t < idAmount; t++)
        {
            for (let i = 0; i < embedAmount; i++)
            {
                for (let d = 0; d < embedAmount; d++)
                {
                    dEmbeds[t][i] += dKey[t][d] * this.keys[i][d] + dValue[t][d] * this.values[i][d];
                    this.keys[i][d] -= this.learningRate * embeds[t][i] * dKey[t][d]; // changes key matrix
                    this.values[i][d] -= this.learningRate * embeds[t][i] * dValue[t][d]; // changes value matrix
                }
            }
        }

        const posOffset = this.maxContext - idAmount;
        for (let i = 0; i < idAmount; i++)
        {
            const ID = ids[i];
            for (let n = 0; n < embedAmount; n++)
            {
                if (ID != 0)
                {
                    this.embedTable[ID][n] -= this.learningRate * dEmbeds[i][n]; // changes the embed table values
                }
                this.posEmbed[posOffset + i][n] -= this.learningRate * dEmbeds[i][n]; // changes the embed position values
            }
        }
        return -Math.log(probs[targetID] + 1e-9);
    }
}


const splitter = new wordSplitter();
splitter.train(brainTrainRaw, 400);

const temperature = 0.65;
const k = 3;
const p = 0.85;
const repPenalty = 1.12;
const context = 16; // how many subwords of context
const thinker = new neuronsFiring(splitter.vocab.size, context, 16, 2, 64, 0.005);
const wordstoID = splitter.encodeIDs(brainTrainRaw);

console.log({
  tokens: wordstoID.length,
  vocabSize: thinker.vocabSize,
  embedSize: thinker.embedSize,
  neurons: thinker.neurons,
  context: context
});

function padLeft(idSeq, size)
{
    const out = new Array(size).fill(0);
    const slice = idSeq.slice(-size);
    const offset = size - slice.length;
    for (let i = 0; i < slice.length; i++)
    {
        out[offset + i] = slice[i];
    }
    return out;
}

const indices = Array.from({ length:wordstoID.length-1 }, (_, idx) => idx + 1);
function shuffle (arr)
{
    for (let i = arr.length - 1; i > 0; i--)
    {
        const j = Math.floor(Math.random() * (i+1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}
for (let step = 0; step < 120; step++)
{
    shuffle(indices);
    let loss = 0;
    thinker.learningRate = 0.01 * Math.pow(0.989, step);
    for (let s = 0; s < indices.length; s++)
    {
        const i = indices[s];
        const slice = wordstoID.slice(Math.max(0, i - context), i);
        const context2 = padLeft(slice, context);
        loss += thinker.trainOnce(context2, wordstoID[i]); // trains the thinker on every "word"
    }
    if (step % 10 == 0)
    {
        console.log(`Step ${step} | Loss: ${(loss/wordstoID.length).toFixed(4)}`);
    }
}
console.log("Train start:", wordstoID.slice(0, 6));
console.log("Prompt start:", splitter.encodeIDs("My"));
function write(start, maxNewSubwords)
{
    const generatedIDs = splitter.encodeIDs(start);
    console.log("1. Encoded prompt:", generatedIDs.map(id => splitter.IDtochar[id]));
    for (let n = 0; n < maxNewSubwords; n++)
    {
        const lastID = generatedIDs[generatedIDs.length - 1];
        const lastToken = splitter.IDtochar[lastID] || '';
        const isWordBoundary = lastToken.endsWith("</w>") || lastToken == "<BOS>";
        const activeTemp = isWordBoundary ? temperature : 0.15;
        const activeK = isWordBoundary ? k : 1;
        const activeP = isWordBoundary ? p : 0.9;
        const activePenalty = isWordBoundary ? repPenalty : 1;
        const { probs } = thinker.prediction(padLeft(generatedIDs, context), activeTemp, activePenalty);
        const nextID = thinker.sample(probs, activeK, activeP); // gets semi-random ID (based on temp and p)
        generatedIDs.push(nextID);
    }
    let nextID;
    while (splitter.IDtochar[nextID] != '.</w>' && splitter.IDtochar[nextID] != '!</w>' && splitter.IDtochar[nextID] != '?</w>' && splitter.IDtochar[nextID] != '.' && splitter.IDtochar[nextID] != '!' && splitter.IDtochar[nextID] != '?')
    { // should run until it hits a punctuation mark
        const lastID = generatedIDs[generatedIDs.length - 1];
        const lastToken = splitter.IDtochar[lastID] || '';
        const isWordBoundary = lastToken.endsWith("</w>") || lastToken == "<BOS>";
        const activeTemp = isWordBoundary ? temperature : 0.15;
        const activeK = isWordBoundary ? k : 1;
        const activeP = isWordBoundary ? p : 0.9;
        const activePenalty = isWordBoundary ? repPenalty : 1;
        const { probs } = thinker.prediction(padLeft(generatedIDs, context), activeTemp, activePenalty);
        nextID = thinker.sample(probs, activeK, activeP); // gets semi-random ID (based on temp and p)
        generatedIDs.push(nextID);
    }
    console.log("2. Pure Greedy Tokens:", generatedIDs.map(id => splitter.IDtochar[id]));
    return splitter.decodeIDs(generatedIDs);
}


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
    
    text = write(startingDict[Math.floor(Math.random() * startingDict.length)], words * 2).split(" ");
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