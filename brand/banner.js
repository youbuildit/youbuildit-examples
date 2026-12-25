// Every command and result in these scenes comes from a real run of the starters.
const BANNER={head:'A head start<br>on your <em>build.</em>',scenes:[
 {name:'Copy',icon:'copy',bar:'templates/javascript/basic-cli',cap:'Take a starter and make it yours',term:[['$','cp -r templates/javascript/basic-cli my-tool'],['$','cd my-tool'],['$','npm install']]},
 {name:'Run',icon:'play',bar:'my-tool',cap:'It already reads files and options',term:[['$','npm start -- cat.txt grep.txt'],['=','Hello from You Build It challenge!\nProcessing: cat.txt\nProcessing: grep.txt'],['$','npm start -- --version'],['=','1.0.0']]},
 {name:'Test',icon:'circle-check',bar:'my-tool',cap:'The first tests are written',term:[['$','npm test'],['=','PASS tests/index.test.js'],['=','  Challenge CLI\n    ✓ should run without arguments\n    ✓ should process files when provided\n    ✓ should support verbose flag'],['=','\nTests:       3 passed, 3 total']]},
 {name:'Python',icon:'file-code-2',bar:'templates/python/basic-cli',cap:'Or start in Python',term:[['$','python src/main.py -v notes.txt'],['=','Verbose mode enabled\nHello from You Build It challenge!\nProcessing file: notes.txt\nFile content length: 49 characters']]}]};
// The copy, play, circle-check and file-code-2 icons are copied from Lucide, under the ISC license in LUCIDE-LICENSE.txt.
const ICON={
"copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
"play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
"circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />",
"file-code-2":"<path d=\"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"m5 16-3 3 3 3\" /> <path d=\"m9 22 3-3-3-3\" />"
};
