const readline = require('readline');
const rl = readline.createInterface({input: process.stdin});
const lines = rl[Symbol.asyncIterator]();

async function ask(question){
console.log(question)
const answer = await lines.next();
return answer.value;
};

function fail(message){
	console.error(message);
	process.exit(1);
};

async function main(){
	const argv = process?.argv ?? [];
	if (argv.length < 3) fail("No argument passed");

	const app = argv[2];
	if (!app) fail("no app name given");
	
	const env = await ask("Which environment? (staging/production)");
	if (env !== "staging" && env !== "production") fail("unknown environment: " + env);

	const sure = await ask("Are you sure? (yes/no)");
	if (sure !== "yes") fail("Deployment cancelled");

	console.log("Deployed "+ app + " to " + env);
	process.exit(0);
};

main();
