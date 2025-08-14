// STEP 6: 用IIFE包裹整个内容
(function () {
    // STEP 7: 创建byeSpeaker对象
    var byeSpeaker = {};

    // 不将speakWord附加到对象上
    var speakWord = "Good Bye";

    // STEP 8: 将speak方法附加到byeSpeaker对象
    byeSpeaker.speak = function (name) {
        console.log(speakWord + " " + name);
    };

    // STEP 9: 暴露到全局作用域
    window.byeSpeaker = byeSpeaker;
})();