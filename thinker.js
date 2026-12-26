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