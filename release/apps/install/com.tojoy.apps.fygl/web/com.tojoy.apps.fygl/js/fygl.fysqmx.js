window.onload = function() {
	if (_nodeId == 'obj_c9ffefc1b62000014412503641701e5d') {
		uiVisible("SZXMZZ",true);
	} else {
		uiVisible("SZXMZZ",false);
	}
    var _vBiztype = ui("BIZTYPE");
    if (_vBiztype == "1" || _vBiztype == "2") {
		uiVisible("ZFJE", true);
		uiVisible("CXJE", false);
	    uiVisible("HKJE", false);
	    uiVisible("JKDH", false);

	    uiRequiredClass("ZFJE", true);
	    uiRequiredClass("CXJE", false);
	    uiRequiredClass("HKJE", false);
	    uiRequiredClass("JKDH", false);
    } else if (_vBiztype == "3") {
		uiVisible("ZFJE", false);
		uiVisible("CXJE", true);
	    uiVisible("HKJE", false);
	    uiVisible("JKDH", true);

	    uiRequiredClass("ZFJE", false);
	    uiRequiredClass("CXJE", true);
	    uiRequiredClass("HKJE", false);
	    uiRequiredClass("JKDH", true);
    } else if (_vBiztype == "4") {
		uiVisible("ZFJE", false);
		uiVisible("CXJE", false);
	    uiVisible("HKJE", true);
	    uiVisible("JKDH", true);

	    uiRequiredClass("ZFJE", false);
	    uiRequiredClass("CXJE", false);
	    uiRequiredClass("HKJE", true);
	    uiRequiredClass("JKDH", true);
    }
}

function onComboboxChangeEvent(boItemName, $combobox, val) {
    if (boItemName == "BIZTYPE") {
	if (val == "1" || val == "2") {
		uiVisible("ZFJE", true);
		uiVisible("CXJE", false);
	    uiVisible("HKJE", false);
	    uiVisible("JKDH", false);

	    uiRequiredClass("ZFJE", true);
	    uiRequiredClass("CXJE", false);
	    uiRequiredClass("HKJE", false);
	    uiRequiredClass("JKDH", false);
	} else if (val == "3") {
		uiVisible("ZFJE", false);
		uiVisible("CXJE", true);
	    uiVisible("HKJE", false);
	    uiVisible("JKDH", true);

	    uiRequiredClass("ZFJE", false);
	    uiRequiredClass("CXJE", true);
	    uiRequiredClass("HKJE", false);
	    uiRequiredClass("JKDH", true);
	} else if (val == "4") {
		uiVisible("ZFJE", false);
		uiVisible("CXJE", false);
	    uiVisible("HKJE", true);
	    uiVisible("JKDH", true);

	    uiRequiredClass("ZFJE", false);
	    uiRequiredClass("CXJE", false);
	    uiRequiredClass("HKJE", true);
	    uiRequiredClass("JKDH", true);
	}
    }
}