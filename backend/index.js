const yargs = require("yargs");
const {hideBin}=require("yargs/helpers");

const {initRepo}=require("./controllers/init");
const {addFile}=require("./controllers/add"); 
const {commitRepo}=require("./controllers/commit");
const {revertRepo}=require("./controllers/revert");
const {pullRepo}=require("./controllers/pull");
const {pushRepo}=require("./controllers/push");


yargs(hideBin(process.argv))
.command("start","Starts a new server",{},startServer)
.command('init',"Initialize a new repository",{},initRepo)

.command('add <file>',"Add a file to the repository",(yargs)=>{yargs.positional("file",{type:"string",describe:"File to add"})}
,(argv)=>{addFile(argv.file)})

.command('commit <message>',
"Commit changes to the repository",
(yargs)=>{yargs.positional("message",
{type:"string",
describe:"Commit message"})
},

(argv)=>{
    commitRepo(argv.message);

}
)


.command("push","Push commits to S3 ",{},pushRepo)
.command("pull","Pull commits from S3 ",{},pullRepo)
.command("revert <commitHash>",
    "Revert to a specific commit",
    (yargs)=>{
    return yargs.positional("commitHash",{
        type:"string",
        describe:"Commit hash to revert to",
        });
    },
   async(argv)=>{
        await revertRepo(argv.commitHash);
    }
)
.demandCommand(1,"Please provide a valid command")
.help().argv;


function startServer() {
  console.log("Server started. Listening for commands...");   
}