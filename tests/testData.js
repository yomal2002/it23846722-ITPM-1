module.exports = [

  // ================= POSITIVE FUNCTIONAL =================

  {
    tcId: 'Pos_Fun_001',
    name: 'Convert a short simple daily statement',
    level: 'S',
    input: 'mata biskat oonee.',
    expected: 'මට බිස්කට් ඕනේ.'
  },
  {
    tcId: 'Pos_Fun_002',
    name: 'Convert simple present action',
    level: 'S',
    input: 'api vaedata yanavaa.',
    expected: 'අපි වැඩට යනවා.'
  },
  {
    tcId: 'Pos_Fun_003',
    name: 'Convert compound sentence with negation',
    level: 'M',
    input: 'mama vaedata yanavaa, haebaeyi kammaeli nisaa dhaenma yannee naee.',
    expected: 'මම වැඩට යනවා, හැබැයි කම්මැලි නිසා දැන්ම යන්නේ නෑ.'
  },
  {
    tcId: 'Pos_Fun_004',
    name: 'Convert compound sentence with sequential actions',
    level: 'M',
    input: 'apita udhaeesana aahaaraya sadhahaa bath saha paan gaththaa',
    expected: 'අපිට උදෑසන ආහාරය සදහා බත් සහ පාන් ගත්තා'
  },
  {
    tcId: 'Pos_Fun_005',
    name: 'Convert complex conditional sentence',
    level: 'M',
    input: 'oyaa dhaenma yanavanam mama nogihin oyaa yanakan innam.',
    expected: 'ඔයා දැන්ම යනවනම් මම නොගිහින් ඔයා යනකන් ඉන්නම්.'
  },
  {
    tcId: 'Pos_Fun_006',
    name: 'Convert complex causal sentence',
    level: 'M',
    input: 'hodhatama leda unath api ivasan inna epaeyi.',
    expected: 'හොදටම ලෙඩ උනත් අපි ඉවසන් ඉන්න එපැයි.'
  },
  {
    tcId: 'Pos_Fun_007',
    name: 'Convert interrogative question about time',
    level: 'M',
    input: 'oyaa kavadhdha gaha kapanna hithan inne?',
    expected: 'ඔයා කවද්ද ගහ කපන්න හිතන් ඉන්නේ?'
  },
  {
    tcId: 'Pos_Fun_008',
    name: 'Convert yes/no question form',
    level: 'M',
    input: 'me bas eka dhaen pitakotuven pitath venavadha?',
    expected: 'මෙ බස් එක දැන් පිටකොටුවෙන් පිටත් වෙනවද?'
  },
  {
    tcId: 'Pos_Fun_009',
    name: 'Convert urgent imperative form',
    level: 'S',
    input: 'dhakuNata haerenna',
    expected: 'දකුණට හැරෙන්න'
  },
  {
    tcId: 'Pos_Fun_0010',
    name: 'Convert simple imperative request',
    level: 'S',
    input: 'mata araka kiyanna.',
    expected: 'මට අරක කියන්න.'
  },
  {
    tcId: 'Pos_Fun_0011',
    name: 'Convert positive affirmative statement',
    level: 'S',
    input: 'eyaa eeka karanavaa.',
    expected: 'එයා ඒක කරනවා.'
  },
  {
    tcId: 'Pos_Fun_0012',
    name: 'Convert negative statement',
    level: 'S',
    input: 'ookata mama enne naee.',
    expected: 'ඕකට මම එන්නෙ නෑ.'
  },
  {
    tcId: 'Pos_Fun_0013',
    name: 'Convert night greeting',
    level: 'S',
    input: 'suBha rathriyak!',
    expected: 'සුභ රත්‍රියක්!'
  },
  {
    tcId: 'Pos_Fun_0014',
    name: 'Convert request to send something',
    level: 'S',
    input: 'oyaage nambar eka mata evanna.',
    expected: 'ඔයාගෙ නම්බර් එක මට එවන්න.'
  },
  {
    tcId: 'Pos_Fun_0015',
    name: 'Convert request to look at something',
    level: 'M',
    input: 'karuNaakaralaa dhiipu pettiya aerala poddak balanna.',
    expected: 'කරුණාකරලා දීපු පෙට්ටිය ඇරල පොඩ්ඩක් බලන්න.'
  },
  {
    tcId: 'Pos_Fun_0016',
    name: 'Convert affirmative response',
    level: 'S',
    input: 'hari, mama karannam.',
    expected: 'හරි, මම කරන්නම්.'
  },
  {
    tcId: 'Pos_Fun_0017',
    name: 'Convert polite apology phrase',
    level: 'M',
    input: 'samaavenna magee varadhin eeka kaedune.',
    expected: 'සමාවෙන්න මගේ වරදින් ඒක කැඩුනෙ.'
  },
  {
    tcId: 'Pos_Fun_0018',
    name: 'Convert informal command',
    level: 'S',
    input: 'oya kiyanakotama enne.',
    expected: 'ඔය කියනකොටම එන්නෙ.'
  },
  {
    tcId: 'Pos_Fun_0019',
    name: 'Convert common daily expression',
    level: 'S',
    input: 'mata godak badaginii',
    expected: 'මට ගොඩක් බඩගිනී'
  },
  {
    tcId: 'Pos_Fun_0020',
    name: 'Convert emotional expression',
    level: 'S',
    input: 'mata kaluvarata baya hithenavaa.',
    expected: 'මට කලුවරට බය හිතෙනවා.'
  },
  {
    tcId: 'Pos_Fun_0021',
    name: 'Convert multi-word collocation',
    level: 'S',
    input: 'apita araka oona',
    expected: 'අපිට අරක ඕන'
  },
  {
    tcId: 'Pos_Fun_0022',
    name: 'Convert phrase with temporal marker',
    level: 'S',
    input: 'poddak inna',
    expected: 'පොඩ්ඩක් ඉන්න'
  },
  {
    tcId: 'Pos_Fun_0023',
    name: 'Convert emphatic repetition',
    level: 'S',
    input: 'podda podda',
    expected: 'පොඩ්ඩ පොඩ්ඩ'
  },
  {
    tcId: 'Pos_Fun_0024',
    name: 'Convert present tense continuous action',
    level: 'S',
    input: 'dhaen hodhatama vahinavaa',
    expected: 'දැන් හොදටම වහිනවා'
  },

  // ================= NEGATIVE FUNCTIONAL =================

  {
    tcId: 'Neg_Fun_001',
    name: 'Missing spaces between words fail',
    level: 'S',
    input: 'apitabathkannaoonee',
    expected: 'අපිට බත් කන්න ඕනේ'
  },
  {
    tcId: 'Neg_Fun_002',
    name: 'Convert long mixed-language Singlish input with slang and errors',
    level: 'L',
    input: 'machan mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha? Please send it before 3pm. Mama office yanna kalin check karanna oonea. Email ekak evanna amaarunam WhatsApp msg ekak dhaapan. api iiyee panthii giyaa. office ekee problems thiyenava. oyaa enavadha maath ekka ? traffic ekak thiyanavaa kiyalaa dhannava.eeth mama gedhara yanna hadhanava.',
    expected: 'මචන් මට අද meeting එකේ Zoom link එක email එකක් විදිහට එවන්න පුළුවන්ද? Please send it before 3pm. මම office යන්න කලින් check කරන්න ඕනේ. Email එකක් එවන්න අමාරුනම් WhatsApp message එකක් දාපන්. අපි ඊයේ පන්තී ගියා. office එකේ problems තියෙනව. ඔයා එනවද මාත් එක්ක ? traffic එකක් තියනවා කියලා දන්නව.ඒත් මම ගෙදර යන්න හදනව.'
  },
  {
    tcId: 'Neg_Fun_003',
    name: 'Spelling error in verb',
    level: 'S',
    input: 'bas eka yanna hadhanawa',
    expected: 'බස් එක යන්න හදනවා'
  },
  {
    tcId: 'Neg_Fun_004',
    name: 'Incorrect vowel produces wrong word',
    level: 'S',
    input: 'mata bonna onee.',
    expected: 'මට බොන්න ඕනේ.'
  },
  {
    tcId: 'Neg_Fun_005',
    name: 'Informal slang with error',
    level: 'S',
    input: 'ubanam niyamai makhn!!',
    expected: 'උබනම් නියමයි මචන්!!'
  },
  {
    tcId: 'Neg_Fun_006',
    name: 'Uncommon word with typo fails',
    level: 'S',
    input: 'apee naQQgi panDhi yanavaa.',
    expected: 'අපේ නංගි පන්ති යනවා.'
  },
  {
    tcId: 'Neg_Fun_007',
    name: 'Misspelled temporal word',
    level: 'S',
    input: 'api hete bath kanavaa',
    expected: 'අපි හෙට බත් කනවා'
  },
  {
    tcId: 'Neg_Fun_008',
    name: 'Ambiguous character combination',
    level: 'S',
    input: 'eyaa gedhara yanna hadanne.',
    expected: 'එයා ගෙදර යන්න හදන්නෙ.'
  },
  {
    tcId: 'Neg_Fun_009',
    name: 'Inconsistent capitalization',
    level: 'M',
    input: 'sudhu noona Gedhara panthi Yannavaa',
    expected: 'සුදු නෝන ගෙදර පන්ති යන්නවා'
  },
  {
    tcId: 'Neg_Fun_0010',
    name: 'Inconsistent capitalization with noun error',
    level: 'M',
    input: 'sudhu noonata pan kanna oonee kiyanavaa.',
    expected: 'සුදු නෝනට පාන් කන්න ඕනේ කියනවා.'
  },

  // ================= UI TEST =================

  {
    tcId: 'Pos_UI_0001',
    name: 'Copy button copies Sinhala output to clipboard',
    level: 'M',
    input: 'akila mata hodhatama gaehuuva',
    expected: 'අකිල මට හොදටම ගැහූව'
  }

];
