gdjs.Game1Code = {};
gdjs.Game1Code.localVariables = [];
gdjs.Game1Code.GDBoundaryObjects1_1final = [];

gdjs.Game1Code.GDEnemyObjects1_1final = [];

gdjs.Game1Code.GDPlayerObjects1_1final = [];

gdjs.Game1Code.GDPlayerObjects1= [];
gdjs.Game1Code.GDPlayerObjects2= [];
gdjs.Game1Code.GDPlatfrom_9595DirtObjects1= [];
gdjs.Game1Code.GDPlatfrom_9595DirtObjects2= [];
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects1= [];
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects2= [];
gdjs.Game1Code.GDPlatfrom_9595StroneObjects1= [];
gdjs.Game1Code.GDPlatfrom_9595StroneObjects2= [];
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects1= [];
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects2= [];
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects1= [];
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects2= [];
gdjs.Game1Code.GDPlatfrom_9595MovingObjects1= [];
gdjs.Game1Code.GDPlatfrom_9595MovingObjects2= [];
gdjs.Game1Code.GDCoinObjects1= [];
gdjs.Game1Code.GDCoinObjects2= [];
gdjs.Game1Code.GDNewBitmapTextObjects1= [];
gdjs.Game1Code.GDNewBitmapTextObjects2= [];
gdjs.Game1Code.GDEnemyObjects1= [];
gdjs.Game1Code.GDEnemyObjects2= [];
gdjs.Game1Code.GDBoundaryObjects1= [];
gdjs.Game1Code.GDBoundaryObjects2= [];
gdjs.Game1Code.GDtimesObjects1= [];
gdjs.Game1Code.GDtimesObjects2= [];
gdjs.Game1Code.GDFlagBlueObjects1= [];
gdjs.Game1Code.GDFlagBlueObjects2= [];


gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game1Code.GDPlayerObjects1});
gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.Game1Code.GDCoinObjects1});
gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game1Code.GDPlayerObjects1});
gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDFlagBlueObjects1Objects = Hashtable.newFrom({"FlagBlue": gdjs.Game1Code.GDFlagBlueObjects1});
gdjs.Game1Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Platfrom_Dirt"), gdjs.Game1Code.GDPlatfrom_9595DirtObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[i].isCollidingWithPoint((( gdjs.Game1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Game1Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Game1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Game1Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[k] = gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}}

}


};gdjs.Game1Code.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Platfrom_Dirt"), gdjs.Game1Code.GDPlatfrom_9595DirtObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[i].isCollidingWithPoint((( gdjs.Game1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Game1Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Game1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Game1Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[k] = gdjs.Game1Code.GDPlatfrom_9595DirtObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}}

}


};gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Game1Code.GDPlayerObjects2});
gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Game1Code.GDEnemyObjects2});
gdjs.Game1Code.asyncCallback9370260 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game1Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game1", false);
}gdjs.Game1Code.localVariables.length = 0;
}
gdjs.Game1Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Game1Code.asyncCallback9370260(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.Game1Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Game1Code.GDPlayerObjects1.length !== 0 ? gdjs.Game1Code.GDPlayerObjects1[0] : null), true, "", 0);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "times");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlayerObjects1[k] = gdjs.Game1Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlayerObjects1[k] = gdjs.Game1Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlayerObjects1[i].getY() > 700 ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlayerObjects1[k] = gdjs.Game1Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDPlayerObjects1[i].setPosition(160,464);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Game1Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects1Objects, gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NewBitmapText"), gdjs.Game1Code.GDNewBitmapTextObjects1);
{for(var i = 0, len = gdjs.Game1Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "coin.wav", false, 100, 1);
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(100);
}{for(var i = 0, len = gdjs.Game1Code.GDNewBitmapTextObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDNewBitmapTextObjects1[i].getBehavior("Text").setText("score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlagBlue"), gdjs.Game1Code.GDFlagBlueObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects1Objects, gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDFlagBlueObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 400);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Win", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game1Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDEnemyObjects1[k] = gdjs.Game1Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{ //Subevents
gdjs.Game1Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game1Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDEnemyObjects1.length;i<l;++i) {
    if ( !(gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDEnemyObjects1[k] = gdjs.Game1Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{ //Subevents
gdjs.Game1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.Game1Code.GDBoundaryObjects1.length = 0;

gdjs.Game1Code.GDEnemyObjects1.length = 0;

gdjs.Game1Code.GDPlayerObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Game1Code.GDBoundaryObjects1_1final.length = 0;
gdjs.Game1Code.GDEnemyObjects1_1final.length = 0;
gdjs.Game1Code.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game1Code.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDPlayerObjects2Objects, gdjs.Game1Code.mapOfGDgdjs_9546Game1Code_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game1Code.GDEnemyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Game1Code.GDEnemyObjects1_1final.indexOf(gdjs.Game1Code.GDEnemyObjects2[j]) === -1 )
            gdjs.Game1Code.GDEnemyObjects1_1final.push(gdjs.Game1Code.GDEnemyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Game1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Game1Code.GDPlayerObjects1_1final.indexOf(gdjs.Game1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Game1Code.GDPlayerObjects1_1final.push(gdjs.Game1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Game1Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlayerObjects2[i].getY() > (( gdjs.Game1Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Game1Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Game1Code.GDPlayerObjects2[k] = gdjs.Game1Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game1Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Game1Code.GDBoundaryObjects1_1final.indexOf(gdjs.Game1Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Game1Code.GDBoundaryObjects1_1final.push(gdjs.Game1Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Game1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Game1Code.GDPlayerObjects1_1final.indexOf(gdjs.Game1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Game1Code.GDPlayerObjects1_1final.push(gdjs.Game1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Game1Code.GDBoundaryObjects1_1final, gdjs.Game1Code.GDBoundaryObjects1);
gdjs.copyArray(gdjs.Game1Code.GDEnemyObjects1_1final, gdjs.Game1Code.GDEnemyObjects1);
gdjs.copyArray(gdjs.Game1Code.GDPlayerObjects1_1final, gdjs.Game1Code.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game1Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game1Code.GDPlayerObjects1[i].getBehavior("Animation").getAnimationName() == "Death" ) {
        isConditionTrue_0 = true;
        gdjs.Game1Code.GDPlayerObjects1[k] = gdjs.Game1Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game1Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9369540);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}
{ //Subevents
gdjs.Game1Code.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "times") >= 30;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "times");
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Lose", false);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("times"), gdjs.Game1Code.GDtimesObjects1);
{for(var i = 0, len = gdjs.Game1Code.GDtimesObjects1.length ;i < len;++i) {
    gdjs.Game1Code.GDtimesObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(Math.abs(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "times") - 30))));
}
}{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(30 - gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "times"));
}}

}


};

gdjs.Game1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game1Code.GDPlayerObjects1.length = 0;
gdjs.Game1Code.GDPlayerObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595DirtObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595StroneObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595StroneObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595MovingObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595MovingObjects2.length = 0;
gdjs.Game1Code.GDCoinObjects1.length = 0;
gdjs.Game1Code.GDCoinObjects2.length = 0;
gdjs.Game1Code.GDNewBitmapTextObjects1.length = 0;
gdjs.Game1Code.GDNewBitmapTextObjects2.length = 0;
gdjs.Game1Code.GDEnemyObjects1.length = 0;
gdjs.Game1Code.GDEnemyObjects2.length = 0;
gdjs.Game1Code.GDBoundaryObjects1.length = 0;
gdjs.Game1Code.GDBoundaryObjects2.length = 0;
gdjs.Game1Code.GDtimesObjects1.length = 0;
gdjs.Game1Code.GDtimesObjects2.length = 0;
gdjs.Game1Code.GDFlagBlueObjects1.length = 0;
gdjs.Game1Code.GDFlagBlueObjects2.length = 0;

gdjs.Game1Code.eventsList3(runtimeScene);
gdjs.Game1Code.GDPlayerObjects1.length = 0;
gdjs.Game1Code.GDPlayerObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595DirtObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595DirtObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Dirt5Objects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595StroneObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595StroneObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595Strone2Objects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595BridgeObjects2.length = 0;
gdjs.Game1Code.GDPlatfrom_9595MovingObjects1.length = 0;
gdjs.Game1Code.GDPlatfrom_9595MovingObjects2.length = 0;
gdjs.Game1Code.GDCoinObjects1.length = 0;
gdjs.Game1Code.GDCoinObjects2.length = 0;
gdjs.Game1Code.GDNewBitmapTextObjects1.length = 0;
gdjs.Game1Code.GDNewBitmapTextObjects2.length = 0;
gdjs.Game1Code.GDEnemyObjects1.length = 0;
gdjs.Game1Code.GDEnemyObjects2.length = 0;
gdjs.Game1Code.GDBoundaryObjects1.length = 0;
gdjs.Game1Code.GDBoundaryObjects2.length = 0;
gdjs.Game1Code.GDtimesObjects1.length = 0;
gdjs.Game1Code.GDtimesObjects2.length = 0;
gdjs.Game1Code.GDFlagBlueObjects1.length = 0;
gdjs.Game1Code.GDFlagBlueObjects2.length = 0;


return;

}

gdjs['Game1Code'] = gdjs.Game1Code;
