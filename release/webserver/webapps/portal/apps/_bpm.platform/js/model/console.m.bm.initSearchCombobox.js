
	function initSearchCombobox() {
		var searchStore = new Ext.data.Store({
					proxy : new Ext.data.HttpProxy({
								method : 'POST',
								url : "./w"
							}),
					baseParams : {
						sid : sessionId,
						cmd : 'CONSOLE_M_BM_SEARCH_MODEL'
					},
					reader : new Ext.data.JsonReader({
								root : 'rows',
								totalProperty : 'totalCount'
							}, ['type', 'name', 'uuid', 'params'

							])
				});

		var resultTpl = new Ext.XTemplate(
				'<table border="0"  cellspacing="0" cellpadding="0" width="100%" class="x-combo-list-talbe-ist">',
				'<tpl for=".">',
				'<tr class="x-combo-list-item search-item"><td width="8%" >{type}</td><td width="47%" valign="">{name}</td><td width="45%">{uuid}</td></tr>',
				'</tpl>', '</table>'

		);

		var search = new Ext.form.ComboBox({
					id : 'searchCombo',
					store : searchStore,
					applyTo : 'search',
					// displayField:'type',
					typeAhead : false,
					loadingText : 'Searching...',
					width :200,
					pageSize : 10,
					// valueField:'',
					listWidth : 700,
					// hideLabel:true,
					hideTrigger : true,
					tpl : resultTpl,
					minChars : 1,
					frame : true,
					// resizable:true,
					// emptyText:'',
					tpl : resultTpl,
					onSelect : function(record, index) {
						var params = record.data.params;

						var obj = params.split(",")[0];

						var id = params.split(",")[1];
						var title = params.split(",")[2];
						var cls = params.split(",")[3];
						if (obj == 'bo') {
							setTimeout(function() {
										openMetaDataCard(id, title, cls);
									}, 500);
						} else if (obj == 'form') {
							setTimeout(function() {
										openFormCard(id, title, cls);
									}, 500);
						} else if (obj == 'field') {
							setTimeout(function() {
										openMetaDataCard(id, title, cls);
									}, 500);
						} else if (obj == 'report') {
							setTimeout(function() {
								openDashboardCard(id, title, cls);
							}, 500);
						} else if (obj == 'flow') {
							setTimeout(function() {
										openWorkFlowCard(id, title, cls);
									}, 500);
						} else if (obj == 'bridge') {
							setTimeout(function() {
										openBridgeCard(id, title, cls);
									}, 500);
						}

						this.collapse();
						this.reset();
					},
					initList : addButtonToComboboxPagingToolbar
				});

	}
	function addButtonToComboboxPagingToolbar() {
		if (!this.list) {
			var cls = 'x-combo-list';

			this.list = new Ext.Layer({
						shadow : this.shadow,
						cls : [cls, this.listClass].join(' '),
						constrain : false
					});

			var lw = this.listWidth
					|| Math.max(this.wrap.getWidth(), this.minListWidth);
			this.list.setWidth(lw);
			this.list.swallowEvent('mousewheel');
			this.assetHeight = 0;

			if (this.title) {
				this.header = this.list.createChild({
							cls : cls + '-hd',
							html : this.title
						});
				this.assetHeight += this.header.getHeight();
			}

			this.innerList = this.list.createChild({
						cls : cls + '-inner'
					});
			this.innerList.on('mouseover', this.onViewOver, this);
			this.innerList.on('mousemove', this.onViewMove, this);
			this.innerList.setWidth(lw - this.list.getFrameWidth('lr'));

			if (this.pageSize) {
				this.footer = this.list.createChild({
							cls : cls + '-ft'
						});
				this.pageTb = new Ext.PagingToolbar({
							store : this.store,
							pageSize : this.pageSize,
							renderTo : this.footer
						});
				this.pageTb.add('-');
				this.pageTb.addButton({
							text :'关闭',
							handler : function() {
								var combo = Ext.getCmp('searchCombo');
								combo.collapse();
								combo.reset();
							},
							tooltip : '关闭结果窗口'
						});
				this.assetHeight += this.footer.getHeight();
			}

			if (!this.tpl) {

				this.tpl = '<tpl for="."><div class="' + cls + '-item">{'
						+ this.displayField + '}</div></tpl>';
			}

			this.view = new Ext.DataView({
						applyTo : this.innerList,
						tpl : this.tpl,
						singleSelect : true,
						selectedClass : this.selectedClass,
						itemSelector : this.itemSelector || '.' + cls + '-item'
					});

			this.view.on('click', this.onViewClick, this);

			this.bindStore(this.store, true);

			if (this.resizable) {
				this.resizer = new Ext.Resizable(this.list, {
							pinned : true,
							handles : 'se'
						});
				this.resizer.on('resize', function(r, w, h) {
							this.maxHeight = h - this.handleHeight
									- this.list.getFrameWidth('tb')
									- this.assetHeight;
							this.listWidth = w;
							this.innerList.setWidth(w
									- this.list.getFrameWidth('lr'));
							this.restrictHeight();
						}, this);
				this[this.pageSize ? 'footer' : 'innerList'].setStyle(
						'margin-bottom', this.handleHeight + 'px');
			}
		}
	}

