// STEP 2: 用IIFE包裹整个内容
(function () {
    // STEP 3: 创建helloSpeaker对象
    var helloSpeaker = {};

    // 不将speakWord附加到对象上
    var speakWord = "Hello";

    // STEP 4: 将speak方法附加到helloSpeaker对象
    helloSpeaker.speak = function (name) {
        console.log(speakWord + " " + name);
    };

    // STEP 5: 暴露到全局作用域
    window.helloSpeaker = helloSpeaker;
})();