import { Question, Grade } from "../types";

export interface RawChallenge {
  level: number;
  type: string;
  skill: string;
  instruction: string;
  question?: string;
  audio_text?: string;
  word?: string;
  options?: string[];
  answer: string;
}

export const CHALLENGES_DATA: RawChallenge[] = [
  // Level 1
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"cat","answer":"cat"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"dog","answer":"dog"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"pen","answer":"pen"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"book","answer":"book"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"apple","answer":"apple"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"ball","answer":"ball"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"fish","answer":"fish"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"bird","answer":"bird"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"sun","answer":"sun"},
  {"level":1,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"milk","answer":"milk"},

  {"level":1,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"cat","answer":"cat"},
  {"level":1,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"dog","answer":"dog"},
  {"level":1,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"apple","answer":"apple"},
  {"level":1,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"sun","answer":"sun"},
  {"level":1,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"book","answer":"book"},

  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal can fly?","options":["dog","bird","cat","fish"],"answer":"bird"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"What do plants need to grow?","options":["water","stone","plastic","paper"],"answer":"water"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which is a star?","options":["moon","sun","earth","water"],"answer":"sun"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Fish live in","options":["water","sky","tree","house"],"answer":"water"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal has wings?","options":["cat","bird","dog","cow"],"answer":"bird"},

  {"level":1,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"I ___ a student","options":["am","is","are","be"],"answer":"am"},
  {"level":1,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ___ a girl","options":["am","is","are","be"],"answer":"is"},
  {"level":1,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"They ___ my friends","options":["am","is","are","be"],"answer":"are"},
  {"level":1,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"This ___ a book","options":["am","is","are","be"],"answer":"is"},
  {"level":1,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"We ___ happy","options":["am","is","are","be"],"answer":"are"},

  // New Level 1 Questions from User
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal can fly?","options":["Dog","Bird","Cat","Fish"],"answer":"Bird"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"What color is the sun?","options":["Blue","Yellow","Green","Black"],"answer":"Yellow"},
  {"level":1,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"2 + 3 = ?","options":["4","5","6","7"],"answer":"5"},
  {"level":1,"type":"grammar","skill":"english","instruction":"Choose the correct answer","question":"Which is a fruit?","options":["Car","Apple","Table","Chair"],"answer":"Apple"},
  {"level":1,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We drink _____.","options":["book","water","pen","desk"],"answer":"water"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal says meow?","options":["Dog","Cat","Bird","Fish"],"answer":"Cat"},
  {"level":1,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"1 + 1 = ?","options":["1","2","3","4"],"answer":"2"},
  {"level":1,"type":"grammar","skill":"english","instruction":"Choose the correct answer","question":"Which is a school object?","options":["Pen","Banana","Tiger","Milk"],"answer":"Pen"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The sky is _____.","options":["green","blue","black","pink"],"answer":"blue"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal is big?","options":["Elephant","Ant","Fish","Bee"],"answer":"Elephant"},
  {"level":1,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"3 + 2 = ?","options":["4","5","6","7"],"answer":"5"},
  {"level":1,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which one is a job?","options":["Teacher","Apple","Table","Dog"],"answer":"Teacher"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"We eat with our _____.","options":["nose","mouth","ear","eye"],"answer":"mouth"},
  {"level":1,"type":"grammar","skill":"english","instruction":"Choose the correct answer","question":"Which is a color?","options":["Run","Blue","Eat","Jump"],"answer":"Blue"},
  {"level":1,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"5 - 2 = ?","options":["2","3","4","5"],"answer":"3"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal can swim?","options":["Fish","Cat","Dog","Lion"],"answer":"Fish"},
  {"level":1,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We sleep at _____.","options":["school","night","book","pen"],"answer":"night"},
  {"level":1,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which is a vegetable?","options":["Carrot","Dog","Chair","Book"],"answer":"Carrot"},
  {"level":1,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"4 + 1 = ?","options":["4","5","6","7"],"answer":"5"},
  {"level":1,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which place is for learning?","options":["School","Zoo","Market","Park"],"answer":"School"},

  // Level 2
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"teacher","answer":"teacher"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"doctor","answer":"doctor"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"banana","answer":"banana"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"tiger","answer":"tiger"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"rabbit","answer":"rabbit"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"school","answer":"school"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"pencil","answer":"pencil"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"flower","answer":"flower"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"water","answer":"water"},
  {"level":2,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"monkey","answer":"monkey"},

  {"level":2,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"teacher","answer":"teacher"},
  {"level":2,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"banana","answer":"banana"},
  {"level":2,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"tiger","answer":"tiger"},
  {"level":2,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"rabbit","answer":"rabbit"},
  {"level":2,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"flower","answer":"flower"},

  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The sun gives us","options":["light","stone","paper","milk"],"answer":"light"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants make food from","options":["sunlight","plastic","stone","sand"],"answer":"sunlight"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Water changes into gas when heated called","options":["steam","ice","stone","sand"],"answer":"steam"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal is a mammal","options":["dog","fish","snake","bird"],"answer":"dog"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Trees give us","options":["oxygen","plastic","metal","glass"],"answer":"oxygen"},

  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ___ to school","options":["go","goes","going","went"],"answer":"goes"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"I ___ football","options":["play","plays","playing","played"],"answer":"play"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"He ___ a bike","options":["have","has","having","had"],"answer":"has"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"They ___ lunch at 12","options":["eat","eats","eating","ate"],"answer":"eat"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"We ___ English","options":["learn","learns","learning","learned"],"answer":"learn"},

  // New Level 2 Questions from User
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which planet do we live on?","options":["Mars","Earth","Venus","Jupiter"],"answer":"Earth"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"6 + 4 = ?","options":["8","9","10","11"],"answer":"10"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ____ a student.","options":["am","is","are","be"],"answer":"is"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal is a mammal?","options":["Snake","Dog","Fish","Frog"],"answer":"Dog"},
  {"level":2,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We use a pencil to _____.","options":["eat","write","sleep","drink"],"answer":"write"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"7 - 3 = ?","options":["3","4","5","6"],"answer":"4"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The sun gives us _____.","options":["water","light","food","paper"],"answer":"light"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"They ____ playing football.","options":["is","are","am","be"],"answer":"are"},
  {"level":2,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which is a transport?","options":["Bus","Apple","Chair","Cat"],"answer":"Bus"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"5 + 5 = ?","options":["8","9","10","11"],"answer":"10"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal lays eggs?","options":["Dog","Cat","Bird","Cow"],"answer":"Bird"},
  {"level":2,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We brush our teeth with a _____.","options":["pen","toothbrush","book","chair"],"answer":"toothbrush"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"8 - 2 = ?","options":["5","6","7","8"],"answer":"6"},
  {"level":2,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"He ____ my friend.","options":["am","is","are","be"],"answer":"is"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which is a season?","options":["Monday","Summer","Morning","Night"],"answer":"Summer"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"3 + 7 = ?","options":["8","9","10","11"],"answer":"10"},
  {"level":2,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants need ____ to grow.","options":["stone","water","paper","plastic"],"answer":"water"},
  {"level":2,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We go to bed at _____.","options":["night","school","book","pen"],"answer":"night"},
  {"level":2,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"10 - 5 = ?","options":["3","4","5","6"],"answer":"5"},
  {"level":2,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which job helps sick people?","options":["Doctor","Farmer","Driver","Singer"],"answer":"Doctor"},

  // Level 3
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"mountain","answer":"mountain"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"river","answer":"river"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"science","answer":"science"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"computer","answer":"computer"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"student","answer":"student"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"teacher","answer":"teacher"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"weather","answer":"weather"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"forest","answer":"forest"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"planet","answer":"planet"},
  {"level":3,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"energy","answer":"energy"},

  {"level":3,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"mountain","answer":"mountain"},
  {"level":3,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"river","answer":"river"},
  {"level":3,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"science","answer":"science"},
  {"level":3,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"forest","answer":"forest"},
  {"level":3,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"planet","answer":"planet"},

  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Earth is a","options":["planet","star","moon","rock"],"answer":"planet"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Water freezes at","options":["0 degree","50 degree","100 degree","10 degree"],"answer":"0 degree"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The moon moves around","options":["earth","sun","mars","water"],"answer":"earth"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants make oxygen by","options":["photosynthesis","running","eating","sleeping"],"answer":"photosynthesis"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Humans need oxygen to","options":["breathe","run","sleep","eat"],"answer":"breathe"},

  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She is ___ than me","options":["taller","tall","tallest","more tall"],"answer":"taller"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"This is the ___ mountain","options":["highest","higher","high","more high"],"answer":"highest"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"There ___ two books","options":["are","is","am","be"],"answer":"are"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"He can ___ English","options":["speak","speaks","speaking","spoke"],"answer":"speak"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"We are ___ football","options":["playing","play","played","plays"],"answer":"playing"},

  // New Level 3 Questions from User
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Water freezes at ____ degrees Celsius.","options":["0","10","50","100"],"answer":"0"},
  {"level":3,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"12 + 8 = ?","options":["18","19","20","21"],"answer":"20"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ____ to school every day.","options":["go","goes","going","went"],"answer":"goes"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which organ helps us breathe?","options":["Heart","Lungs","Brain","Stomach"],"answer":"Lungs"},
  {"level":3,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which continent is Vietnam in?","options":["Europe","Asia","Africa","America"],"answer":"Asia"},
  {"level":3,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"15 - 7 = ?","options":["6","7","8","9"],"answer":"8"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"They ____ playing now.","options":["is","are","am","be"],"answer":"are"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The Earth goes around the _____.","options":["Moon","Sun","Mars","Star"],"answer":"Sun"},
  {"level":3,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We should drink ____ water every day.","options":["clean","dirty","hot","cold"],"answer":"clean"},
  {"level":3,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"20 + 5 = ?","options":["24","25","26","27"],"answer":"25"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which animal is a reptile?","options":["Dog","Snake","Cat","Cow"],"answer":"Snake"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"I ____ a book yesterday.","options":["read","reads","reading","readed"],"answer":"read"},
  {"level":3,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which place sells medicine?","options":["Hospital","Pharmacy","School","Park"],"answer":"Pharmacy"},
  {"level":3,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"18 - 9 = ?","options":["7","8","9","10"],"answer":"9"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants make food by _____.","options":["breathing","photosynthesis","sleeping","walking"],"answer":"photosynthesis"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"We use ____ to see.","options":["ears","eyes","nose","mouth"],"answer":"eyes"},
  {"level":3,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"10 x 2 = ?","options":["10","20","30","40"],"answer":"20"},
  {"level":3,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ____ playing football yesterday.","options":["is","was","are","am"],"answer":"was"},
  {"level":3,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which is renewable energy?","options":["Coal","Wind","Oil","Gas"],"answer":"Wind"},
  {"level":3,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"We should protect the _____.","options":["environment","paper","chair","desk"],"answer":"environment"},

  // Level 4
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"environment","answer":"environment"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"pollution","answer":"pollution"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"electricity","answer":"electricity"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"recycle","answer":"recycle"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"scientist","answer":"scientist"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"chemical","answer":"chemical"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"biology","answer":"biology"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"physics","answer":"physics"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"gravity","answer":"gravity"},
  {"level":4,"type":"dictation","skill":"listening","instruction":"Listen and write the word","audio_text":"energy","answer":"energy"},

  {"level":4,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"environment","answer":"environment"},
  {"level":4,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"pollution","answer":"pollution"},
  {"level":4,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"scientist","answer":"scientist"},
  {"level":4,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"gravity","answer":"gravity"},
  {"level":4,"type":"pronunciation","skill":"speaking","instruction":"Listen and pronounce the word","word":"electricity","answer":"electricity"},

  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Gravity pulls objects toward","options":["earth","sun","moon","water"],"answer":"earth"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Pollution affects","options":["environment","books","food","chairs"],"answer":"environment"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Electricity is a form of","options":["energy","water","sand","stone"],"answer":"energy"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants produce oxygen by","options":["photosynthesis","running","burning","freezing"],"answer":"photosynthesis"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The ozone layer protects Earth from","options":["sun rays","rain","wind","cloud"],"answer":"sun rays"},

  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She ___ English for 3 years","options":["has learned","learn","learning","learned"],"answer":"has learned"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"They ___ to school yesterday","options":["went","go","going","goes"],"answer":"went"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"If it rains, we ___ at home","options":["stay","stays","staying","stayed"],"answer":"stay"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"This is the ___ building","options":["tallest","taller","tall","more tall"],"answer":"tallest"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"He ___ playing football now","options":["is","are","am","be"],"answer":"is"},

  // New Level 4 Questions from User
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The boiling point of water is ____ degrees Celsius.","options":["50","75","100","120"],"answer":"100"},
  {"level":4,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"25 + 15 = ?","options":["35","40","45","50"],"answer":"40"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"If I study hard, I ____ pass the exam.","options":["will","am","is","are"],"answer":"will"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which gas do plants take in?","options":["Oxygen","Carbon dioxide","Hydrogen","Nitrogen"],"answer":"Carbon dioxide"},
  {"level":4,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Vietnam is a country in ____ Asia.","options":["North","South","East","West"],"answer":"South"},
  {"level":4,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"30 - 12 = ?","options":["16","17","18","19"],"answer":"18"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She has lived here ____ 5 years.","options":["since","for","at","in"],"answer":"for"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The heart pumps ____ around the body.","options":["water","blood","air","food"],"answer":"blood"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which is the largest planet?","options":["Earth","Mars","Jupiter","Venus"],"answer":"Jupiter"},
  {"level":4,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"40 ÷ 5 = ?","options":["6","7","8","9"],"answer":"8"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"If it rains, we ____ stay home.","options":["will","am","is","are"],"answer":"will"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Which energy comes from the sun?","options":["Solar","Wind","Water","Coal"],"answer":"Solar"},
  {"level":4,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"We should reduce ____ to protect Earth.","options":["pollution","water","trees","air"],"answer":"pollution"},
  {"level":4,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"50 - 20 = ?","options":["25","30","35","40"],"answer":"30"},
  {"level":4,"type":"grammar","skill":"grammar","instruction":"Choose the correct answer","question":"She is ____ than her brother.","options":["tall","taller","tallest","more tall"],"answer":"taller"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"The brain controls the _____.","options":["body","water","air","food"],"answer":"body"},
  {"level":4,"type":"grammar","skill":"math","instruction":"Choose the correct answer","question":"60 ÷ 10 = ?","options":["5","6","7","8"],"answer":"6"},
  {"level":4,"type":"grammar","skill":"daily","instruction":"Choose the correct answer","question":"We use the internet to ____ information.","options":["find","eat","sleep","walk"],"answer":"find"},
  {"level":4,"type":"grammar","skill":"social","instruction":"Choose the correct answer","question":"Which country is in Southeast Asia?","options":["Vietnam","France","USA","Brazil"],"answer":"Vietnam"},
  {"level":4,"type":"science","skill":"knowledge","instruction":"Choose the correct answer","question":"Plants need sunlight for _____.","options":["photosynthesis","sleep","walking","running"],"answer":"photosynthesis"}
];

export function getGradeLevel(grade: Grade): number {
  switch (grade) {
    case "1-2": return 1;
    case "3-4": return 2;
    case "5-6": return 3;
    case "6+": return 4;
    default: return 1;
  }
}

export function mapChallengeToQuestion(challenge: RawChallenge, index: number): Question {
  return {
    id: `static-${challenge.level}-${index}`,
    type: challenge.type,
    question: challenge.question || challenge.instruction,
    options: challenge.options,
    answer: challenge.answer,
    audioText: challenge.audio_text,
    word: challenge.word,
    points: challenge.level * 10,
  };
}
