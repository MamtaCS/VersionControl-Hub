const fs=require('fs');
const path=require('path');
const {promisify}=require('util');

const readdir=promisify(fs.readdir);
const copyFile=promisify(fs.copyFile);


async function revertRepo(commitHash) {
    const repoPath=path.resolve(process.cwd(),".apnaGit");
    const commitsPath=path.join(repoPath,"commits");


    try{
        const commitDir=path.join(commitsPath,commitHash);
        const files=await readdir(commitDir);
        const parentDir=path.dirname(repoPath,"..");
        
        for(const file of files){
            await copyFile(path.join(commitDir,file),path.join(parentDir,file));
        }
        console.log(`Reverted to commit ${commitHash} successfully.`);

    }catch(err){
        console.error("Error reverting to commit:",err);
    }
    
}

module.exports = {revertRepo};