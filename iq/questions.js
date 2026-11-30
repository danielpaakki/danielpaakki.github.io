// Question bank. Every item is original. "answer" is the index of the correct option.
// Categories: pattern (visual matrices), numerical, verbal (verbal & logical reasoning).

// Matrix cell: { s: shape, n: count, f: fill, r: rotation (arrows), z: size scale }
const C = (s, n = 1, f = 'k', r = 0) => ({ s, n, f, r });

const QUESTIONS = [
  // ---------- Pattern / matrix reasoning ----------
  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: [C('circle',1),C('circle',2),C('circle',3), C('square',1),C('square',2),C('square',3), C('triangle',1),C('triangle',2)],
    options: [C('triangle',3), C('triangle',2), C('square',3), C('circle',3), C('triangle',4), C('triangle',1)], answer: 0 },

  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: [C('circle',1,'k'),C('square',1,'k'),C('triangle',1,'k'), C('square',1,'g'),C('triangle',1,'g'),C('circle',1,'g'), C('triangle',1,'w'),C('circle',1,'w')],
    options: [C('square',1,'k'), C('triangle',1,'w'), C('square',1,'w'), C('circle',1,'w'), C('square',1,'g'), C('diamond',1,'w')], answer: 2 },

  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: [0,45,90, 90,135,180, 180,225].map(r => C('arrow',1,'k',r)),
    options: [225,180,270,315,90,0].map(r => C('arrow',1,'k',r)), answer: 2 },

  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: [C('circle',1),C('square',2),C('diamond',3), C('circle',2),C('square',3),C('diamond',4), C('circle',3),C('square',4)],
    options: [C('diamond',4), C('square',5), C('diamond',6), C('circle',5), C('diamond',5), C('diamond',3)], answer: 4 },

  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: [C('circle',1,'k'),C('circle',2,'w'),C('circle',3,'g'), C('square',2,'k'),C('square',2,'w'),C('square',4,'g'), C('triangle',3,'k'),C('triangle',1,'w')],
    options: [C('triangle',3,'g'), C('triangle',4,'k'), C('triangle',4,'w'), C('triangle',5,'g'), C('square',4,'g'), C('triangle',4,'g')], answer: 5 },

  // Three independent Latin squares: shape, fill and count.
  { cat: 'pattern', type: 'matrix', prompt: 'Which option completes the pattern?',
    cells: (() => { const S=['circle','square','triangle'], F=['k','g','w'], out=[];
      for (let r=0;r<3;r++) for (let c=0;c<3;c++) if (!(r===2&&c===2)) out.push(C(S[(r+c)%3], (r+2*c)%3+1, F[(2*r+c)%3]));
      return out; })(),
    options: [C('square',2,'k'), C('square',1,'g'), C('square',1,'k'), C('circle',1,'k'), C('square',1,'w'), C('triangle',3,'k')], answer: 2 },

  // One continuous rotation through the grid, fill alternating.
  { cat: 'pattern', type: 'matrix', prompt: 'Read the grid left to right, top to bottom. Which option comes next?',
    cells: [0,1,2,3,4,5,6,7].map(i => C('arrow',1,i%2?'w':'k',i*45)),
    options: [C('arrow',1,'k',315), C('arrow',1,'w',0), C('arrow',1,'k',45), C('arrow',1,'k',0), C('arrow',1,'k',180), C('arrow',1,'w',315)], answer: 3 },

  // ---------- Numerical reasoning ----------
  { cat: 'numerical', prompt: 'What number comes next?  3, 5, 9, 15, 23, …', options: ['31','33','35','29','37'], answer: 1 },
  { cat: 'numerical', prompt: 'What number comes next?  1, 1, 2, 3, 5, 8, …', options: ['11','12','13','14','16'], answer: 2 },
  { cat: 'numerical', prompt: 'What number comes next?  2, 6, 12, 20, 30, …', options: ['40','42','44','36','48'], answer: 1 },
  { cat: 'numerical', prompt: 'What number comes next?  81, 27, 9, 3, …', options: ['0','1','1.5','2','−3'], answer: 1 },
  { cat: 'numerical', prompt: 'What number comes next?  5, 7, 11, 13, 17, …', options: ['19','21','23','18','20'], answer: 0 },
  { cat: 'numerical', prompt: 'What number comes next?  3, 6, 4, 8, 6, 12, …', options: ['8','10','14','24','9'], answer: 1 },
  { cat: 'numerical', prompt: 'What number comes next?  1, 2, 6, 24, 120, …', options: ['240','600','720','144','840'], answer: 2 },
  { cat: 'numerical', prompt: 'What number comes next?  2, 3, 5, 9, 17, …', options: ['25','31','33','34','35'], answer: 2 },

  // ---------- Verbal & logical reasoning ----------
  { cat: 'verbal', prompt: 'Book is to reading as fork is to …', options: ['drawing','writing','eating','stirring','cooking'], answer: 2 },
  { cat: 'verbal', prompt: 'Which word does not belong?', options: ['apple','banana','carrot','cherry','grape'], answer: 2 },
  { cat: 'verbal', prompt: 'All Bloops are Razzies. All Razzies are Lazzies. Therefore all Bloops are Lazzies.', options: ['True','False','Cannot be determined'], answer: 0 },
  { cat: 'verbal', prompt: 'Some cats are black. Some black things are cars. Therefore some cats are cars.', options: ['True','False','Cannot be determined'], answer: 2 },
  { cat: 'verbal', prompt: 'Alex is taller than Sam. Sam is taller than Robin. Who is the shortest?', options: ['Alex','Sam','Robin','Cannot be determined'], answer: 2 },
  { cat: 'verbal', prompt: 'A bat and a ball cost €1.10 in total. The bat costs €1.00 more than the ball. How much does the ball cost?', options: ['€0.10','€0.05','€0.01','€0.15','€0.55'], answer: 1 },
  { cat: 'verbal', prompt: 'If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?', options: ['100 minutes','20 minutes','5 minutes','1 minute','50 minutes'], answer: 2 },
  { cat: 'verbal', prompt: 'Which word is the odd one out?', options: ['listen','silent','enlist','tinsel','island'], answer: 4 },
  { cat: 'verbal', prompt: 'What is the smaller angle between the hands of a clock at 3:15?', options: ['0°','7.5°','15°','22.5°','30°'], answer: 1 },
  { cat: 'verbal', prompt: 'Today is Wednesday. What day of the week will it be 100 days from today?', options: ['Thursday','Friday','Saturday','Monday','Wednesday'], answer: 1 },
  { cat: 'verbal', prompt: 'Which letter comes next?  A, C, F, J, O, …', options: ['T','U','V','S','W'], answer: 1 },
  { cat: 'verbal', prompt: 'A cube painted on all sides is cut into 27 equal small cubes. How many small cubes have exactly two painted faces?', options: ['6','8','12','16','24'], answer: 2 },
];

const CATEGORY_NAMES = { pattern: 'Pattern recognition', numerical: 'Numerical reasoning', verbal: 'Verbal & logical reasoning' };
