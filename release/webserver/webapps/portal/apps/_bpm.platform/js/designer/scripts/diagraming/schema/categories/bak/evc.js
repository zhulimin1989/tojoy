/**
 * EVC shapes
 */

Schema.addCategory({
	name: "evc",
	text: "EVC Shape",
	dataAttributes: [
		{name: "No.", type:"number", value:"", category: "default"},
		{name: "Name", type:"string", value:"", category: "default"},
		{name: "Owner", type:"string", value:"", category: "default"},
		{name: "Link", type:"link", value:"", category: "default"},
		{name: "Memo", type:"string", value:"", category: "default"},
		{name: "Cost", type:"number", value:"", category: "default"},
		{name: "Time", type:"number", value:"", category: "default"},
		{name: "Manner", type:"list", value:"", category: "default"},
		{name: "Department", type:"string", value:"", category: "default"},
		{name: "Input", type:"string", value:"", category: "default"},
		{name: "Output", type:"string", value:"", category: "default"},
		{name: "Risk", type:"string", value:"", category: "default"},
		{name: "Remarks", type:"string", value:"", category: "default"}
	]
});

/**
 * ValueChain1
 */
Schema.addShape({
	name: "valueChain1",
	title: "Value Chain1",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	textBlock: {x: "Math.min(h/2,w/6)", y: "0", w: "w-Math.min(h/2,w/6)*2", h: "h"},
	anchors: [{x: "w*0.5", y: "0"}, {x: "w", y: "h*0.5"}, {x: "w*0.5", y: "h"}, {x: "Math.min(h/2,w/6)", y: "h*0.5"}],
	path: [
		{
			actions: [
				{action: "move", x: "Math.min(h/2,w/6)", y: "h*0.5"},
				{action: "line", x: "0", y: "0"},
				{action: "line", x: "w-Math.min(h/2,w/6)", y: "0"},
				{action: "line", x: "w", y: "h*0.5"},
				{action: "line", x: "w-Math.min(h/2,w/6)", y: "h"},
				{action: "line", x: "0", y: "h"},
				{action: "line", x: "Math.min(h/2,w/6)", y: "h*0.5"},
				{action: "close"}          
			]
		}
	]
});

/**
 * ValueChain2
 */
Schema.addShape({
	name: "valueChain2",
	title: "Value Chain2",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	textBlock: {x: "Math.min(h/2,w/6)", y: "0", w: "w-Math.min(h/2,w/6)*2", h: "h"},
	anchors: [{x: "w*0.5", y: "0"}, {x: "w-Math.min(h/2,w/6)", y: "h*0.5"}, {x: "w*0.5", y: "h"}, {x: "0", y: "h*0.5"}],
	path: [
		{
			actions: [
				{action: "move", x: "0", y: "h*0.5"},
				{action: "line", x: "Math.min(h/2,w/6)", y: "0"},
				{action: "line", x: "w", y: "0"},
				{action: "line", x: "w-Math.min(h/2,w/6)", y: "h*0.5"},
				{action: "line", x: "w", y: "h"},
				{action: "line", x: "Math.min(h/2,w/6)", y: "h"},
				{action: "line", x: "0", y: "h*0.5"},
				{action: "close"}          
			]
		}
	]
});

/**
 *ValueChain3 
 */
Schema.addShape({
	name: "valueChain3",
	title: "Value Chain3",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	path: [
		{
			actions: [
				{action: "move", x: "0", y: "0"},
				{action: "line", x: "w-Math.min(h/2,w/6)", y: "0"},
				{action: "line", x: "w", y: "h*0.5"},
				{action: "line", x: "w-Math.min(h/2,w/6)", y: "h"},
				{action: "line", x: "0", y: "h"},
				{action: "line", x: "0", y: "0"},
				{action: "close"}          
			]
		}
	]
});

/**
 * ValueChain4
 */
Schema.addShape({
	name: "valueChain4",
	title: "Value Chain4",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	path: [
		{
			actions: [
				{action: "move", x: "0", y: "h*0.5"},
				{action: "line", x: "Math.min(h/2,w/6)", y: "0"},
				{action: "line", x: "w", y: "0"},
				{action: "line", x: "w", y: "h"},
				{action: "line", x: "Math.min(h/2,w/6)", y: "h"},
				{action: "line", x: "0", y: "h*0.5"},
				{action: "close"}          
			]
		}
	]
});

/**
 * ValueChain5
 */
Schema.addShape({
	name: "valueChain5",
	title: "Value Chain5",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	textBlock: {x: "0", y: "Math.min(h/2,w/6)", w: "w", h: "h-Math.min(h/2,w/6)"},
	path: [
		{
			actions: [
				{action: "move", x: "w*0.5", y: "0"},
				{action: "line", x: "w", y: "Math.min(h/2,w/6)"},
				{action: "line", x: "w", y: "h"},
				{action: "line", x: "0", y: "h"},
				{action: "line", x: "0", y: "Math.min(h/2,w/6)"},
				{action: "line", x: "w*0.5", y: "0"},
				{action: "close"}          
			]
		}
	]
});

/**
 * ValueChain6
 */
Schema.addShape({
	name: "valueChain6",
	title: "Value Chain6",
	text: "",
	category: "evc",
	props: {
		w: 150,
		h: 70
	},
	textBlock: {x: "0", y: "0", w: "w", h: "h-Math.min(h/2,w/6)"},
	path: [
		{
			actions: [
				{action: "move", x: "0", y: "0"},
				{action: "line", x: "w", y: "0"},
				{action: "line", x: "w", y: "h-Math.min(h/2,w/6)"},
				{action: "line", x: "w*0.5", y: "h"},
				{action: "line", x: "0", y: "h-Math.min(h/2,w/6)"},
				{action: "line", x: "0", y: "0"},
				{action: "close"}          
			]
		}
	]
});