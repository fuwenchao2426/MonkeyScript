// ==UserScript==
// @name         备注
// @namespace    Violentmonkey Scripts
// @match        https://fxg.jinritemai.com/ffa/morder/logistics/ebill-delivery-v2*
// @grant        none
// @version      2.0
// @require  https://lf6-cdn-tos.bytecdntp.com/cdn/expire-1-M/jquery/3.6.0/jquery.min.js
// ==/UserScript==

(function () {

    function changeReactInputValue(inputDom, newText) {
        let lastValue = inputDom.value;
        inputDom.value = newText;
        let event = new Event("input", { bubbles: true });
        event.simulated = true;
        let tracker = inputDom._valueTracker;
        if (tracker) tracker.setValue(lastValue);
        inputDom.dispatchEvent(event);
    }

  function waitForTextarea(callback) {
  let timer = setInterval(() => {
    let textarea = $('textarea.auxo-input');
    if (textarea.length > 0) {
      clearInterval(timer);
      callback(textarea);
    }
  }, 50);
}


    console.clear();
    console.log("%c【备注脚本已加载：新版 + 合并订单 + jQuery】", "color:#fff;background:#f40;padding:4px;");

    // 监听备注列（第 4 列）
    $('body').on('click', 'tr>td:nth-child(4) .style_expandedRow__nNNbt', function (even) {
        even.stopPropagation();
        even.preventDefault();

        let ee=$(this);

        let ii = ee.index();

        let row = ee.parents('tr');

        console.log(ee[0],ii,row[0]);

        // 1. 获取买家昵称（第 2 列）
        let nickname = $('span',$('td:nth-child(3)', row).children().eq(ii)).eq(1).text().trim();

        // 2. 获取商品信息（第 6 列）
        let goodsText = $('td:nth-child(6)', row).children().eq(ii).text();

        // 3. 提取所有商品的 “单价x数量”
        const arr = goodsText.match(/(\d+)\/.*?x(\d+)/);
        const result = arr ? arr[1] + 'x' + arr[2] : '';

        // 合并备注内容
        let remark = `${nickname}，${result}`;

        // 复制到剪贴板
        $('body').append($('<input id="Finput">'));
        let ff = $('#Finput');
        ff.val(remark).select();
        document.execCommand('copy');
        ff.remove();

        // 打开备注编辑框
        let svgBtn = $('svg', this).parent();
        svgBtn[0].click();

        // 自动填写备注（如果为空）
        let textarea = $('textarea.auxo-input');
        // 等 textarea 出现后再填
        waitForTextarea(textarea => {
          if (textarea.val() === "") {
            changeReactInputValue(textarea[0], remark);

             // 5. 再点保存（永远不会失败）
            $('button:contains("保存")').click();
          }
        });

        console.log("备注内容：", remark);
    });

})();
