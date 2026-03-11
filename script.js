class Ability {
    constructor(name, resistances, immunities, weaknesses) {
        this.name =name
        this.resistances = resistances
        this.immunities = immunities
        this.weaknesses = weaknesses
    }
}

class Type {

    constructor(typename) {
        this.typename = typename
    
        this.weaknesses = []
    
        this.immunities = []
    
        this.resistances = []
    
    }

}

class Attack {
    constructor(name, type) {
        this.name = name
        this.type = type.typename
    }
}

class MoveSet {
        constructor(...attacks) {
            this.attacks = attacks.slice(0,6);
        }
}

const Fire = new Type("Fire")
const Water = new Type("Water")
const Grass = new Type("Grass")
const Flying = new Type("Flying")
const Rock = new Type("Rock")
const Fighting = new Type("Fighting")
const Psychic = new Type("Psychic")
const Ghost = new Type("Ghost")
const Dark = new Type("Dark")
const Bug = new Type("Bug")
const Ice = new Type("Ice")
const Dragon = new Type("Dragon")
const Normal = new Type("Normal")
const Electric = new Type("Electric")
const Ground = new Type("Ground")
const Poison = new Type("Poison")
const Steel = new Type("Steel")
const None = new Type("None")





const Types = [
    Fire,
    Water,
    Grass,
    Flying,
    Rock,
    Fighting,
    Psychic,
    Ghost,
    Dark,
    Bug,
    Ice,
    Dragon,
    Normal,
    Electric,
    Poison,
    Ground,
    Steel,
    None
]

Fire.weaknesses = ['Water', 'Ground', 'Rock']
Fire.resistances = ['Fire', 'Bug', 'Ice', 'Grass', 'Steel']

Water.weaknesses = ['Electric', 'Grass']
Water.resistances = ['Fire', 'Water', 'Ice', 'Steel']

Grass.weaknesses = ['Fire', 'Bug', 'Flying', 'Poison', 'Ice']
Grass.resistances = ['Grass', 'Water', 'Electric', 'Ground']

Flying.weaknesses = ['Rock','Ice','Electric']
Flying.resistances = ['Fighting', 'Grass', 'Bug', 'Ground']
Flying.immunities = ['Ground']

Rock.weaknesses = ['Water', 'Grass', 'Ground', 'Fighting', 'Steel']
Rock.resistances = ['Fire','Flying','Normal','Poison']

Fighting.weaknesses = ['Flying','Psychic']
Fighting.resistances = ['Bug', 'Dark','Rock']

Psychic.weaknesses = ['Bug','Dark','Ghost']
Psychic.resistances = ['Fighting','Psychic']

Ghost.weaknesses = ['Dark','Ghost']
Ghost.resistances = ['Bug','Poison']
Ghost.immunities = ['Fighting','Normal']

Dark.weaknesses = ['Bug','Fighting']
Dark.resistances = ['Dark','Ghost']
Dark.immunities = ['Psychic']

Bug.weaknesses = ['Fire','Flying','Rock']
Bug.resistances = ['Fighting', 'Grass', 'Ground']

Ice.weaknesses = ['Fire','Fighting','Rock','Steel']
Ice.resistances = ['Ice']

Dragon.weaknesses = ['Ice','Dragon']
Dragon.resistances = ['Electric','Fire','Grass','Water']

Normal.weaknesses = ['Fighting']
Normal.immunities = ['Ghost']

Electric.weaknesses = ['Ground']
Electric.resistances = ['Electric','Flying','Steel']

Ground.weaknesses = ['Grass','Ice','Water']
Ground.resistances = ['Poison','Rock']
Ground.immunities = ['Electric']

Poison.weaknesses = ['Ground','Psychic']
Poison.resistances = ['Bug','Fighting','Grass','Poison']

Steel.weaknesses = ['Fighting','Fire','Ground']
Steel.resistances = ['Bug','Dark','Dragon','Flying','Ghost','Grass','Ice','Normal','Psychic','Rock','Steel']
Steel.immunities = ['Poison']



class Pokemon {
    constructor(name,type1,type2) {
        this.name = name
        this.type1 = type1
        this.type2 = type2
        this.immunities = []
        this.weaknesses = []
        this.resistances = []
        this.veryWeak = []
        this.veryResisted = []
        this.typeRelationship()
    }

    
    typeRelationship() {
        if(this.type2) {
            this.immunities = this.combineProperties(this.type1.immunities, this.type2.immunities)
            const [weaknesses, resistances, veryWeak, veryResisted] = Pokemon.combineWeaknessesAndResistances(this.type1,this.type2)
            this.weaknesses = weaknesses.filter(type => !this.immunities.includes(type))
            this.resistances = resistances.filter(type => !this.immunities.includes(type))
            this.veryWeak = veryWeak.filter(type => !this.immunities.includes(type))
            this.veryResisted = veryResisted.filter(type => !this.immunities.includes(type))
        }
    }

    

    combineProperties(property1, property2) {
        return [...new Set([...property1,...property2])];
    }



    static combineWeaknessesAndResistances(type1, type2) {
        const combined = {
            weaknesses: [],
            resistances: [],
            veryWeak: [],
            veryResisted: []
        };
    
        combined.weaknesses = [...type1.weaknesses, ...type2.weaknesses];
        combined.resistances = [...type1.resistances, ...type2.resistances];
    
        // Identify very weak and very resisted types (before creating a Set)
        combined.veryWeak = combined.weaknesses.filter((type, index) => {
            const firstIndex = combined.weaknesses.indexOf(type);
            const lastIndex = combined.weaknesses.lastIndexOf(type);
            return firstIndex !== lastIndex;
        });
    
        combined.veryResisted = combined.resistances.filter((type, index) => {
            const firstIndex = combined.resistances.indexOf(type);
            const lastIndex = combined.resistances.lastIndexOf(type);
            return firstIndex !== lastIndex;
        });
    
        // Remove all duplicates from combined weaknesses and resistances using Set
        combined.weaknesses = [...new Set(combined.weaknesses)];
        combined.resistances = [...new Set(combined.resistances)];

        combined.veryWeak = [...new Set(combined.veryWeak)];
        combined.veryResisted = [...new Set(combined.veryResisted)];

        // Filter out neutralities
        const filteredWeaknesses = combined.weaknesses.filter(type => !combined.resistances.includes(type));
        const filteredResistances = combined.resistances.filter(type => !combined.weaknesses.includes(type));

        // Filter out extremities
        const filteredWeakExtremities = filteredWeaknesses.filter(type => !combined.veryWeak.includes(type));
        const filteredResistancesExtremities = filteredResistances.filter(type => !combined.veryResisted.includes(type));
    
        // Filter out immunities
        const finalWeaknesses = filteredWeakExtremities.filter(type => !type1.immunities.includes(type));
        const finalResistances = filteredResistancesExtremities.filter(type => !type1.immunities.includes(type));
    
        return [finalWeaknesses, finalResistances, combined.veryWeak, combined.veryResisted];
    }
    
    

     displayTypeRelationships() {
        console.log("Immunities: ",this.immunities)
        console.log("Weaknesses: ",this.weaknesses)
        console.log("Resistances: ",this.resistances)
        console.log("VeryWeaknesses: ",this.veryWeak)
        console.log("VeryResistances: ",this.veryResisted)
     }
}

function checkTypeMoveCoverage(moveSet, pokemon) {
    const weaknesses = [];
    const resistances = [];
    const immunities = [];
    const veryWeak = [];
    const veryResisted = [];

    for (const attack of moveSet.attacks) {
        const moveType = attack.type; // Get the move type as a string
        
        if (pokemon.weaknesses.includes(moveType)) {
            weaknesses.push(moveType);
        }

        if (pokemon.resistances.includes(moveType)) {
            resistances.push(moveType);
        }

        if (pokemon.immunities.includes(moveType)) {
            immunities.push(moveType);
        }
        if (pokemon.veryWeak.includes(moveType)) {
            veryWeak.push(moveType);
        }
        if (pokemon.veryResisted.includes(moveType)) {
            veryResisted.push(moveType);
        }
    }

     console.log(pokemon)
    console.log('Type coverage resistances: ',resistances)
    console.log('Type coverage Very Resisted: ',veryResisted)
    console.log('Type coverage weaknesses: ',weaknesses)
    console.log('Type coverage Very Weak: ',veryWeak)
    console.log('Type coverage immunities: ',immunities)
    
    
    

    // Return the coverage results object
    return {
        weaknesses: weaknesses,
        resistances: resistances,
        immunities: immunities,
        veryWeak: veryWeak,
        veryResisted: veryResisted
    };
}



const MotorDrive = new Ability("Motor Drive",[] ,[Electric],[])

const FightingMove = new Attack("FightingMove", Fighting);
const SteelMove = new Attack("SteelMove", Steel);
const BugMove = new Attack("BugMove", Bug);
const DarkMove = new Attack("DarkMove", Dark)
const DragonMove = new Attack("DragonMove", Dragon)
const RockMove = new Attack("RockMove", Rock)
const GroundMove = new Attack("GroundMove", Ground)
const WaterMove = new Attack("WaterMove", Water)
const IceMove = new Attack("IceMove", Ice)
const GhostMove = new Attack("GhostMove", Ghost)
const GrassMove = new Attack("GrassMove", Grass)
const PoisonMove = new Attack("PoisonMove", Poison)
const ElectricMove = new Attack("ElectricMove", Electric)
const FlyingMove = new Attack("FlyingMove", Flying)
const FireMove = new Attack('FireMove', Fire)
const PsychicMove = new Attack('PsychicMove', Psychic)
const NormalMove = new Attack('NormalMove', Normal)



const Moves = [
    FightingMove,
    SteelMove,
    BugMove,
    DarkMove,
    DragonMove,
    RockMove,
    GroundMove,
    WaterMove,
    IceMove,
    GhostMove,
    GrassMove,
    PoisonMove,
    ElectricMove,
    FlyingMove,
    FireMove,
    PsychicMove,
    NormalMove,
]



function findAdequateTypeSwitchIn(moveSet, numCandidates) {
    const switchInCandidates = [
        { pokemon: Gliscor, score: -Infinity },
    ];
    
    for (const pokemon of UniquePokemonTypeCombosGen5) {
        // Calculate the type move coverage for the current Pokémon
        const coverageResult = checkTypeMoveCoverage(moveSet, pokemon);
    
        // Calculate a score for the Pokémon based on its resistances and immunities
        const score = coverageResult.resistances.length + (coverageResult.veryResisted.length * 1.5) + (coverageResult.immunities.length * 1.5) - ((coverageResult.weaknesses.length * 1.5) + (coverageResult.veryWeak.length * 2));
    
        // Check if the Pokémon is already in candidates
        const existingCandidate = switchInCandidates.find(candidate => candidate.pokemon === pokemon);
    
        if (!existingCandidate) {
            // If it's not in candidates, add it
            switchInCandidates.push({ pokemon, score });
        } else {
            // If it's in candidates, replace it if the new score is better
            if (score >= existingCandidate.score) {
                existingCandidate.score = score;
            }
        }
    }
    
    // Sort the candidates by score in descending order
    switchInCandidates.sort((a, b) => b.score - a.score);

    // Return the top N candidates
    return switchInCandidates.slice(0, numCandidates);
    
}

const Gliscor = new Pokemon("Gliscor",Flying,Ground)
const Charizard = new Pokemon("Charizard", Fire, Flying)
const Scizor = new Pokemon("Scizor", Bug, Steel)
const Alomomola = new Pokemon("Alomomola", Water, None)
const Electivire = new Pokemon("Electivire", Electric, None)
const Garchomp = new Pokemon("Garchomp", Dragon, Ground)
const Spiritomb = new Pokemon("Spiritomb", Ghost, Dark)
const Masquerain = new Pokemon("Masquerain", Bug, Flying)
const Bronzong = new Pokemon("Bronzong", Steel, Psychic)
const Ludicolo = new Pokemon("Ludicolo", Water, Grass)
const Abomasnow = new Pokemon("Abomasnow", Grass, Ice)
const Ferrothorn = new Pokemon("Ferrothorn", Grass, Steel)
const Leavany = new Pokemon("Leavany", Grass, Bug)
const Venusaur = new Pokemon("Venausaur", Grass, Poison)
const Probopass = new Pokemon("Probopass", Steel, Rock)
const RotomWash = new Pokemon("Rotom-Wash", Water, Electric)
const Rotom = new Pokemon("Rotom", Ghost, Electric)
const Mantine = new Pokemon("Mantine", Water, Flying)
const Alakazam = new Pokemon("Alakazam",Psychic, None)
const Absol = new Pokemon("Absol", Dark, None)
const Aerodactyl = new Pokemon("Aerodactyl", Rock, Flying)
const Ambipom = new Pokemon("Ambipom", Normal, None)
const Armaldo = new Pokemon("Armaldo", Bug, Rock)
const Ninetails = new Pokemon("Ninetails", Fire, None)
const Beedrill = new Pokemon("Beedrill", Bug, Poison)
const Rampardos = new Pokemon("Rampardos", Rock, None)
const Articuno = new Pokemon("Articuno", Ice, Flying)
const Haxorus = new Pokemon("Haxorus", Dragon, None)
const Claydol = new Pokemon("Claydol", Ground, Psychic)
const Mismagius = new Pokemon("Mismagius", Ghost, None)
const Gastrodon = new Pokemon("Gastrodon", Water, Ground)
const Meganium = new Pokemon("Meganium",Grass,None)
const Beartic = new Pokemon("Beartic",Ice,None)
const Galvantula = new Pokemon("Galvantula",Bug,Electric)
const Bibarel = new Pokemon('Bibarel',Water,Normal)
const Bisharp = new Pokemon('Bisharp',Dark,Steel)
const Infernape = new Pokemon('Infernape',Fire,Fighting)
const Fearow = new Pokemon('Fearow',Flying,Normal)
const Breloom = new Pokemon('Breloom',Grass,Fighting)
const Heracross = new Pokemon('Heracross',Bug,Fighting)
const Pinsir = new Pokemon('Pinsir',Bug,None)
const Shedninja = new Pokemon('Shedninja',Bug,Ghost)
const Surskit = new Pokemon('Surskit',Bug,Water)
const Nincada = new Pokemon('Nincada',Bug,Ground)
const Volcarona = new Pokemon('Volcarona',Bug,Fire)
const Carracosta = new Pokemon('Carracosta',Water,Rock)
const Sharpedo = new Pokemon('Sharpedo',Water,Dark)
const Dewgong = new Pokemon('Dewgong',Water,Ice)
const Empoleon = new Pokemon('Empoleon',Water,Steel)
const Tenntacruel = new Pokemon('Tentacruel',Water,Poison)
const Jellicent = new Pokemon('Jellicent', Water, Ghost)
const Kingdra = new Pokemon('Kingdra',Water,Dragon)
const Poliwhrath = new Pokemon('Poliwrath',Water,Fighting)
const Slowbrow = new Pokemon('Slowbro',Water,Psychic)
const Cradily = new Pokemon('Cradily',Rock,Grass)
const Golem = new Pokemon('Golem',Rock,Ground)
const Lunatone = new Pokemon('Lunatone', Rock,Psychic)
const Magcargo = new Pokemon('Magcargo',Fire,Rock)
const Tyranitar = new Pokemon('Tyranitar',Rock,Dark)
const Cacturne = new Pokemon('Cacturne',Dark,Grass)
const Hydreigon = new Pokemon('Hydreigon',Dark,Dragon)
const Honchkrow = new Pokemon('Honchkrow',Dark,Flying)
const Houndoom = new Pokemon('Houndoom',Dark,Fire)
const Drapion = new Pokemon('Drapion',Dark,Poison)
const Krookodile = new Pokemon('Krookodile',Dark,Ground)
const Scrafty = new Pokemon('Scrafty',Dark,Fighting)
const Weavile = new Pokemon('Weavile',Dark,Ice)
const Chandelure = new Pokemon('Chandelure',Ghost,Fire)
const Drifblim = new Pokemon('Drifblim',Ghost,Flying)
const Froslass = new Pokemon('Froslass',Ghost,Ice)
const Gengar = new Pokemon('Gengar',Ghost,Poison)
const Golurk = new Pokemon('Golurk',Ghost,Ground)
const Emolga = new Pokemon('Emolga',Electric,Flying)
const Magnezone = new Pokemon('Magnezone',Electric,Steel)
const RotomFrost = new Pokemon('Rotom-Frost',Electric,Ice)
const RotomHeat = new Pokemon('Rotom-Heat',Electric,Fire)
const RotomMow = new Pokemon('Rotom-Mow',Electric,Grass)
const Stunfisk = new Pokemon('Stunfisk',Electric,Ground)
const Altaria = new Pokemon('Altaria',Dragon,Flying)
const Exeggutor = new Pokemon('Execggutor',Grass,Psychic)
const Gallade = new Pokemon('Gallade',Psychic,Fighting)
const Girafarig = new Pokemon('Girafarig',Normal,Psychic)
const Jynx = new Pokemon('Jynx',Psychic,Ice)
const Swoobat = new Pokemon('Swoobat',Psychic,Flying)
const Camerupt = new Pokemon('Camerupt', Fire, Ground)
const Lucario = new Pokemon('Lucario',Steel,Fighting)
const Skarmory = new Pokemon('Skarmory',Steel,Flying)
const Excadrill = new Pokemon('Excadrill',Steel,Ground)
const Mamoswine = new Pokemon('Mamoswine',Ground,Ice)
const Nidoking = new Pokemon('Nidoking',Ground,Poison)
const Torterra = new Pokemon('Torterra',Grass,Ground)
const Crobat = new Pokemon('Crobat',Poison,Flying)
const Jumpluff = new Pokemon('Jumpluff',Grass,Flying)
const Klinklang = new Pokemon('Klinklang',Steel,None)
const Weezing = new Pokemon('Weezing',Poison,None)
const Sandslash = new Pokemon('Sandslash',Ground,None)
const Conkeldurr = new Pokemon('Conkeldurr',Fighting,None)




const UniquePokemonTypeCombosGen5 = [
    
    Gliscor,
    Charizard,
    Mantine,
    Alomomola,
    Electivire,
    Masquerain,
    Bronzong,
    Spiritomb,
    Scizor,
    Garchomp,
    Ludicolo,
    Abomasnow,
    Ferrothorn,
    Leavany,
    Venusaur,
    Probopass,
    RotomWash,
    Rotom,
    Alakazam,
    Absol,
    Aerodactyl,
    Ambipom,
    Armaldo,
    Ninetails,
    Beedrill,
    Rampardos,
    Articuno,
    Haxorus,
    Claydol,
    Mismagius,
    Gastrodon,
    Meganium,
    Beartic,
    Galvantula,
    Bibarel,
    Bisharp,
    Infernape,
    Fearow,
    Breloom,
    Heracross, 
    Pinsir,
    Shedninja,
    Surskit,
    Nincada ,
    Volcarona,
    Carracosta,
    Sharpedo,
    Dewgong,
    Empoleon,
    Tenntacruel,
    Jellicent,
    Kingdra,
    Poliwhrath,
    Slowbrow,
    Cradily,
    Golem,
    Lunatone,
    Magcargo,
    Tyranitar,
    Cacturne,
    Hydreigon,
    Honchkrow,
    Houndoom,
    Drapion,
    Krookodile,
    Scrafty,
    Weavile,
    Chandelure,
    Drifblim,
    Froslass,
    Gengar,
    Golurk,
    Emolga,
    Magnezone,
    RotomFrost,
    RotomHeat,
    RotomMow,
    Stunfisk,
    Altaria,
    Exeggutor,
    Gallade,
    Girafarig,
    Jynx,
    Swoobat,
    Camerupt,
    Lucario,
    Skarmory,
    Excadrill,
    Mamoswine,
    Nidoking,
    Torterra,
    Crobat,
    Jumpluff,
    Klinklang,
    Weezing,
    Sandslash,
    Conkeldurr,

]


function displayBestPokemonSwitch(moveSet, numCandidates) {
    const bestSwitchInCandidates = findAdequateTypeSwitchIn(moveSet, numCandidates);
    const resultContainer = document.getElementById('resultContainer');
    
    // Create a string to store the results
    let resultsString = '<h2>Best Switch-In Candidates(descending order):</h2>';
    
    for (const candidate of bestSwitchInCandidates) {
        const { pokemon, score} = candidate;
        
        // Add information about each candidate to the results string
        resultsString += `
            <div>
                <p>Name: ${pokemon.name}</p>
                <p>Score: ${score}<p/>
            </div>
        `;
    }

    // Set the content of the result container
    resultContainer.innerHTML = resultsString;
}



// Code for web page Implementation


    const numberOfSelects = 6;

    // Loop through each select element and populate it with options
    for (let i = 1; i <= numberOfSelects; i++) {
        Moves.forEach(move => {
            const option = document.createElement('option');
            option.value = move.name;
            option.textContent = move.name;
            const moveSelect = document.getElementById(`moveSelect${i}`);
            if (moveSelect) {
                moveSelect.appendChild(option);
            }
        });
    }

    
const dropdowns = document.querySelectorAll('select');

// Loop through each dropdown and set its value to null (empty string)
dropdowns.forEach(dropdown => {
    dropdown.value = '';
});


    const moveSetForm = document.getElementById('moveSetForm');
    moveSetForm.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent the form from submitting and reloading the page
    
        // Get the selected move names from the dropdowns
        const selectedMoves = [];
        for (let i = 1; i <= 6; i++) {
            const moveSelect = document.getElementById(`moveSelect${i}`);
            const selectedMoveName = moveSelect.value;
            
            // Find the Attack object based on the name
            const selectedMove = Moves.find(move => move.name === selectedMoveName);
        
            if (selectedMove) {
                selectedMoves.push(selectedMove);
            }
        }
        
        // Create a MoveSet object with the selected moves
        const moveSet = new MoveSet(...selectedMoves)
        // Call the findBestPokemonSwitch function with the moveSet
        displayBestPokemonSwitch(moveSet, 7)
    });

    
    