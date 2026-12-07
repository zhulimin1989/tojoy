/**
 * Organization shapes
 */

Schema.addCategory({
	name: "organization",
	text: "Organization Shape",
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
 * Organization
 */
Schema.addShape({
	name: "organization",
	title: "Organization",
	text: "",
	category: "organization",
	props: {
		w: 120,
		h: 70
	},
	lineStyle: {lineWidth: 2, lineColor: "220,87,18"},
	fillStyle: {
		type: "gradient",
		gradientType: "linear",
		beginColor: "245,236,186",
		endColor: "244,208,0",
		angle: Math.PI*0.5
	},
	textBlock: {x: "w*0.15", y: "h*0.19", w: "w*0.8", h: "h*0.62"},
	path: [
		{
			actions: [
				{action: "move", x: "0", y: "h*0.5"},
				{action: "curve", x1: "0", y1: "-h/6", x2: "w", y2: "-h/6", x: "w", y: "h*0.5"},
				{action: "curve", x1: "w", y1: "h+h/6", x2: "0", y2: "h+h/6", x: "0", y: "h*0.5"},
				{action: "move", x: "w*0.15", y: "h*0.13"},
				{action: "line", x: "w*0.15", y: "h*0.87"}          
			]
		}
	]
});

/**
 * Role
 */
Schema.addShape({
	name: "role",
	title: "Role",
	text: "",
	category: "organization",
	props: {
		w: 120,
		h: 70
	},
	lineStyle: {lineWidth: 2, lineColor: "220,87,18"},
	fillStyle: {
		type: "gradient",
		gradientType: "linear",
		beginColor: "245,236,186",
		endColor: "244,208,0",
		angle: Math.PI*0.5
	},
	textBlock: {x: "w*0.14", y: "0", w: "w*0.86", h: "h"},
	path: [
		{
			actions: {ref: "rectangle"}
		},
		{
			actions: [
			    {action: "move", x: "w/6", y: "0"},
				{action: "line", x: "w/6", y: "h"}            
			]
		},
		{
			lineStyle: {
				lineWidth: 0
			},
			fillStyle: {
				type: "none"
			},
			actions: {ref: "rectangle"}
		}
	]
});

/**
 * Employee
 */
Schema.addShape({
	name: "employee",
	title: "Employee",
	text: "",
	category: "organization",
	props: {
		w: 120,
		h: 70
	},
	lineStyle: {lineWidth: 2, lineColor: "220,87,18"},
	fillStyle: {
		type: "gradient",
		gradientType: "linear",
		beginColor: "245,236,186",
		endColor: "244,208,0",
		angle: Math.PI*0.5
	},
	path: [
		{
			actions: {ref: "rectangle"}
		}
	]
});