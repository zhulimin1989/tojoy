var color_track = {
    yellow: "255,168,17", //子流程的黄色
    green: "36,180,105", //翠绿色
    green1: "117,206,160", //浅绿
    green2: "17,134,73", //深绿
    green3: "231,246,238", //很淡的绿色
    gray: "207,207,207", //灰色
    white: "255,255,255", //白色
    red: "219,82,82" //结束红
}
//tips : processEndStyle.run = processRunStyle.finish
var processEndStyle = {
    // 白色边框,翠绿色连线
    start: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green
        }
    }],
    // 白色边框,翠绿色连线
    wait: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green
        }
    }],
    // 白色边框,翠绿色连线
    run: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green
        }
    }],
    // 白色边框,翠绿色连线
    notrun: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.gray
        }
    }],
    // 灰色色边框,结束红
    notrun_end: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.red
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.gray,
            "lineWidth": 1
        }
    }],
    // 白色边框,翠绿色连线
    run_end: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green,
            "lineWidth": 1
        }
    }],
    // 黄色边框,翠绿色连线
    callActivityrun: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.yellow
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green
        }
    }],
    // 黄色边框,翠绿色连线
    callActivityfinish: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.yellow
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green
        }
    }]
};
var processRunStyle = {
    // 淡绿色框,浅绿色连线
    start: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.green3
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green1
        }
    }],
    // 淡绿色框,浅绿色连线
    finish: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.green3
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green1
        }
    }],
    // 浅绿色连线
    run: [{
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green1
        }
    }],
    // 绿色框，深绿色线
    wait: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: "167,208,186"
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green2
        }
    }],
    // 黄色背景,深绿色边框和线
    callActivityWait: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.yellow
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green2
        }
    }],
    // 灰色边框,灰色连线
    notrun: [{
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.gray
        }
    }],
    notrun_end: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.red
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.gray,
            "lineWidth": 1
        }
    }],
    // 白色边框,翠绿色连线
    run_end: [{
        "styleCategory": "fill",
        "value": {
            type: "solid",
            color: color_track.white
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green,
            "lineWidth": 1
        }
    }],
    // 黄色框,浅绿色连线
    callActivityfinish: [{
        "styleCategory": "fill",
        "value": {
            "type": "solid",
            "color": color_track.yellow
        }
    }, {
        "styleCategory": "line",
        "value": {
            "lineColor": color_track.green1
        }
    }]
};
function getUserPhotoIconDataAttr(id, photoImgUrl, position) {
    var horizontal;
    if (position == 0) {
        horizontal = "left";
    }
    if (position == 1) {
        horizontal = "center";
    }
    if (position == 2) {
        horizontal = "right";
    }
    var photo = {
        w: 30,
        h: 30,
        category: "custom",
        icon: photoImgUrl,
        name: "",
        showName: false,
        showType: "icon",
        type: "string",
        value: "",
        horizontal: horizontal,
        vertical: "mosttop",
        radius: 5,
        title: eval(id)
    };
    return photo;
}
function getStateDataAttr(stateImgUrl, name, modelType) {
    var state = {
        category: "custom",
        icon: stateImgUrl,
        name: name,
        w: 16,
        h: 16,
        modelType: modelType,
        textw: 54,
        imgT: 0,
        showName: true,
        showType: "icon",
        type: "string",
        value: "",
        horizontal: "rightedge2",
        vertical: "mostbottom"
    };
    return state;
}
