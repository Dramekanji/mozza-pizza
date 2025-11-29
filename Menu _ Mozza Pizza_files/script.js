function placeOrderCustom(id,i)
{
    new Ajax.Updater('o', '/?p=ajax&get=nOrder',{
        method: 'post',
        parameters: {
            variety: id,
            item: i,
            checkout:true
        },
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('o').setStyle({
                padding: '0px'
            });
            showO(619);
            showClose();
            $('indicator').hide();
        }
    });
}

function placeOrder(id, i, c, type)
{
	if(noDeliveryUntil7){
        if(userLanguage == 'EN'){
            var msg = '<p style="font-weight: bold;">This restaurant is currently not accepting orders</p><p>You have an option to pre-order for delivery or pick up at 07:00 am</p>';
        } else {
            var msg = '<p>Vous avez l\'option de placer votre pré-commande pour une livraison ou pour emporter à 7:00 du matin !</p>';
        }
        showWarning('oops', msg);
        return;
    }
    if(type == 'r'){
        if(c){
            new Ajax.Updater('o', '/?p=ajax&get=nOrder',{
                method: 'post',
                parameters: {
                    variety: id,
                    item: i
                },
                evalScripts: true,
                onLoading: function(){
                    $('indicator').show();
                },
                onComplete: function(){
                    $('o').setStyle({padding: '0px'});
                    showO(619);
                    showClose();
                    $('indicator').hide();
                }
            });
        }
        else{
            new Ajax.Request('/?p=ajax&get=itemDetails',{
                method: 'post',
                parameters: {
                    variety: id,
                    item: i
                },
                onLoading: function(){
                    $('indicator').show();
                },
                onComplete: function(t){
                    var data = t.responseText.evalJSON();
                    if(data.hasSize){
                        var params= {
                            price : data.price[1],
                            size: i,
                            productName: data.productName,
                            quantity: data.quantity,
                            product:data.id,
                            action:'addToCart',
                            c:false
                        };
                    }
                    else{
                        var params = {
                            price : data.price[1],
                            size:'',
                            productName: data.productName,
                            quantity: data.quantity,
                            product:data.id,
                            action: 'addToCart',
                            c: false
                        };
                    }
                    new Ajax.Request('/?p=ajax&get=setOrder',{
                        method: 'post',
                        parameters: params,
                        evalScripts: true,
                        onComplete: function(){
                            showCart();
                        }
                    });

                    $('indicator').hide();
                }
            });
        }
    }
    else if(type == 'c'){
        new Ajax.Updater('o', '/?p=ajax&get=nOrderCombo',{
            method: 'post',
            parameters: {
                variety: id,
                item: i
            },
            evalScripts: true,
            onLoading: function(){
                $('indicator').show();
            },
            onComplete: function(){
                $('o').setStyle({padding: '0px'});
                showO(619);
                showClose();
                $('indicator').hide();
            }
        });
    }
}

function tipDriver(price, productName, qty)
{
    new Ajax.Request('/?p=ajax&get=setOrder',{
        method: 'post',
        parameters: {action: 'addToCart', c: false, quantity:qty ,product: '000', price: price,productName: productName, size:''},
        onLoading: function(){$('indicator').show();},
        onComplete: function(){$('indicator').hide();showCart();}
    })
}

function chooseTip(co){
    $w('tipValue_10 tipValue_15 tipValue_20 tipValue_pad tipValue_other').each(
                        function(e){
                            if($(e)) {
                            $(e).observe('click', function(){
                                if(e != 'tipValue_other'){
                                        p = e.split('_')[1];
                                        new Ajax.Request('/?p=ajax&get=setTip', {
                                            asynchronous: false,
                                            method: 'post',
                                            parameters: {value: p, percent: true},
                                            onLoading: function(){
                                                $('indicator').show();
                                            },
                                            onComplete: function(){
                                                $('indicator').hide();
                                                showCheckoutCart();

                                                if(co==true)
                                                    canOrder = true;
                                            }
                                        });
                                        $('otherTipValue').hide();
                                }
                                else{
                                    $('otherTipValue').show().value='0.00';
                                    $('otherTipValue').observe('blur', function(){
                                        if(parseInt(this.value) > 0){
                                            new Ajax.Request('/?p=ajax&get=setTip', {
                                                asynchronous: false,
                                                method: 'post',
                                                parameters: {value: this.value, percent: false},
                                                onLoading: function(){
                                                    $('indicator').show();
                                                },
                                                onComplete: function(){
                                                    $('indicator').hide();
                                                    showCheckoutCart();

                                                    if(co==true)
                                                        canOrder = true;
                                                }
                                            });
                                        }
                                    })
                                }
                            })
                        }
                    }
                    )
}

function hideOrderForm()
{
    $('o').hide();
    $('oc').hide();
    $('o').innerHTML = '';
	$('o').setStyle({position: 'fixed'});

    $('messages').hide();

    $('o').setStyle({
        padding:'10px'
    });
    $('o').update();
}

function showCart()
{
    new Ajax.Updater('loadCart', '/?p=ajax&get=order',
    {
        method: 'post',
        parameters: {
            action: ''
        },
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
        }
    }
    );
}

function removeOrderItem(product, sid)
{
    new Ajax.Request('/?p=ajax&get=decrementOrder',{
        method: 'post',
        parameters: {
            product: product,
            sid: sid,
            act:'remove'
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
            showCart();
        }
    })
}

function removeDeal()
{
    new Ajax.Request('/?p=ajax&get=removeDeal',{
       method:'post',
       onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
        }
    });
}

function setAddress(address, latitude, longitude, redirect, isSavedAddress,resto){
	if(userLanguage=='FR')
		redirect+='&lang=fr';

    new Ajax.Request('/?p=ajax&get=setAddress&action=set',{
        method: 'post',
        parameters: {
            address: address,
            latitude: latitude,
            longitude: longitude,
            redirect: redirect,
            isSavedAddress: isSavedAddress,
            r:resto
        },
        onComplete: function(t){
            var data = t.responseText;
            if(data == 'address_accepted'){
                if(redirect)
                    window.location.href='/?p='+redirect;
                else if(redirect)
                    window.location.reload();
            }
            else{
                showWarning('oops', data);
            }
        }
    });
}

function getNearbyRestos(address, latitude, longitude, redirect, isSavedAddress)
{
   new Ajax.Request('/?p=ajax&get=getNearbyRestos',{
        method: 'post',
        evalScripts: true,
        parameters: {
            address: address,
            latitude: latitude,
            longitude: longitude,
            redirect: redirect,
            isSavedAddress: isSavedAddress
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(t){

           var data = t.responseText.evalJSON();
//return;
           if(data.length > 1){
                $('o').update();
                showO(500);

                var div = new Element('div', {'class':'addressDisplay'});
			var ul = new Element('ul');
			var lititle = new Element('li', {'class':'title'}).update(messages.chooseAddress);

			$('o').insert(div);
			div.insert(ul);
			ul.insert(lititle);
			var i=0;
			data.each(function(a){
			    var c = i%2==0 ? 'odd' : 'even';
			    var li = new Element('li', {'class':c});
			    var href = new Element('a', {'href':'#', 'id':'address_'+i, 'style':'display: block;'}).update(a.name);
			    var script = new Element('script', {'type':'text/javascript'}).update('$(\'address_'+i+'\').observe(\'click\', function(event){ setAddress(\''+addslashes(address)+'\',\''+latitude+'\', \''+longitude+'\', \''+redirect+'\', '+isSavedAddress+','+a.id+'); event.stop() })');

			    li.insert(href);
			    li.insert(script);
			    ul.insert(li);
			    i++;
			});
                showClose();
           }
           else if(data.length == 1){
               setAddress(addslashes(address),latitude, longitude, redirect, isSavedAddress,data[0].id);
           }
           else if(data.length == 0){
               showWarning('oops', messages.noRestaurantInArea);
           }

           $('indicator').hide();
        }
    });
}


function showWarningMessage(message)
{
    $('oc').show();
    $('putMessage').update(message);
    $('messages').show();

    var h = $('messages').getHeight();
    $('messages').setStyle({
        'marginTop':'-'+(h/2)+'px'
    });
}

function showSetLocation(redirect)
{
    new Ajax.Updater('o','/?p=ajax&get=showSetLocation',{
        method: 'post',
        parameters: {
            redirect: redirect
        },
        evalScripts: true,
        onComplete: function(){
            $('oc').show();
            $('o').appear();
            showClose();
            $('messages').hide();
            $('oc').setOpacity(.7);
        }
    });
}

function addslashes(str)
{
    return (str + '').replace(/[\\"']/g, '\\$&').replace(/\u0000/g, '\\0');
}

function showClose(reopen)
{
    if( typeof(reopen) == 'boolean')
        a = new Element('a', {'href':'#', 'style':'position: absolute; top: -23px; right:-23px;','onclick':'document.cookie="hideUpsell=true"; hideOrderForm(); return false;','id':'closeJSWindow'}).update(new Element('img',{'src':IMAGES_DIR + images.cancel}));
    else
        a = new Element('a', {'href':'#', 'style':'position: absolute; top: -23px; right:-23px;','onclick':'hideOrderForm(); return false;','id':'closeJSWindow'}).update(new Element('img',{'src':IMAGES_DIR + images.cancel}));
    $('o').insert(a);
}


function showModifyAddress(address){
    new Ajax.Updater('o', '/?p=ajax&get=addressFunctions',{
        method: 'post',
        parameters: {
            act: 'edit',
            address:address
        },
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            showO(700);
            $('o').setStyle({padding: '0px'});
            showClose();
            $('indicator').hide();
        }
    })
}
function showAddAddress(){
    new Ajax.Updater('o', '/?p=ajax&get=addressFunctions',{
        method: 'post',
        parameters: {
            act: 'add'
        },
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            showO(700);
            $('o').setStyle({padding: '0px'});
            showClose();
            $('indicator').hide();
        }
    })
}

function showEditAccount(){
    new Ajax.Updater('o','/?p=ajax&get=modifyAccount',{
        method: 'post',
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            showO(453);
            $('o').setStyle({padding: '0px'});
            showClose();
            $('indicator').hide();
        }
    })
}

function showCheckoutCart(){
    new Ajax.Updater('cr', '/?p=ajax&get=cart',{
        method: 'post',
        parameters: {
            action: ''
        },
        evalScripts: true,
        asynchronous: false,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
        }
    });
}

function useCoupon(coupon)
{
    new Ajax.Request('/?p=ajax&get=couponFunctions',{
        method: 'post',
        parameters: {
            action: 'add',
            coupon: coupon
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(t){
            if(t.responseText == 'ok'){
                showCheckoutCart();
            }
            else{
                showWarning('oops', t.responseText);
            }
            $('indicator').hide();

        }
    })
}

function reorder(order, modify){
    var x = true;
	var cancel = false;
	new Ajax.Request('/?p=ajax&get=recentOrder', {
		asynchronous: false,
		method: 'post',
		parameters: {order: order},
		onLoading: function(){ $('indicator').show(); $('oc').show(); },
		onComplete: function(data){
            answer = data.responseText.evalJSON();

            if( answer.notToday == true ){
                x = false;
                showWarning('oops', messages.itemNotAvailableToday);
                return;
            }


            //verifica daca fiecare item mai e in grup ... daca nu ghinion :)

            new Ajax.Request('/?p=ajax&get=checkExistance', {
                method: 'post',
                asynchronous: false,
                parameters: {items: data.responseText },
                onComplete: function(data){
                    a = data.responseText.evalJSON();

                    if( a.exists == false ){
                        x = false;
                        showWarning('oops', messages.itemMissing);
                        cancel = true;
                        return;
                   }
                }
            });

			if(cancel == true){
                new Ajax.Request('/?p=ajax&get=cancelOrder', { method: 'post'});
                return;
            }

			var itmCnt = 0;
			for( var i=0; i<answer.length; i++ ){
				if( answer[i].isCombo == 'N' && answer[i].customise == true ){
					var c = 0;
					t = answer[i].t;
					displayOrder = answer[i].displayOrder;
					size = answer[i].size;
					qty = answer[i].quantity;
					items = answer[i].items;
					product = answer[i].product;
					course = answer[i].course;
					callsNeeded = answer[i].callsNeeded;


					new Ajax.Request('/?p=ajax&get=drop', {
						asynchronous: false,
						method: 'post',
						parameters: { item: 'size_' + size, product: product, t: t, action:'add' },
						onComplete: function(){//end first call
							c++;
							new Ajax.Request( '/?p=ajax&get=drop', {
								asynchronous: false,
								method: 'post',
								parameters: {item: 'displayOrder_'+size, displayOrder: displayOrder, product: product, t: t, action: 'add'},
								onComplete: function(){ //end second call
									c++;
									for( var j=0; j<items.length;j++ ){
										itemType = items[j].type;
										itemNames = items[j].name;

										if( itemType == 'ci' ){
											placeOn = items[j].placeOn;
										}

										for(var x=0; x < itemNames.length; x++){
												params = { item: itemType+'_'+itemNames[x], product: product, t:t, action: 'add' };
												if(itemType == 'ci'){
                                                    params = { item: itemType+'_'+itemNames[x], product: product, t:t, action: 'add', placeOn: placeOn[x] };
												}
											new Ajax.Request('/?p=ajax&get=drop', {// start sending the customisation
												asynchronous: false,
												method: 'post',
												parameters: params,
												onComplete: function(){
													c++;
													if(c == callsNeeded){
														var _p = {'c': true, action: 'addToCart', product: product, course: course, isCombo: false, t: t};
														new Ajax.Request('/?p=ajax&get=setOrder', {
															asynchronous: false,
															method: 'post',
															parameters: _p,
                                                            onComplete: function(){
                                                                for(var x=2;x<=qty;x++){
                                                                    new Ajax.Request('/?p=ajax&get=incrementOrder',{
                                                                        method: 'post',
                                                                        parameters: {
                                                                            product: product,
                                                                            sid: t
                                                                        },
                                                                        asynchronous: false
                                                                    });
                                                                }
                                                            }
														});
														itmCnt++;
													}
												}

											});//end customisation sending
										}
									}
								}
							} );
							//if(itmCnt == answer.length){window.location.href='/?p=checkout';}
						}
					});//size
				}
				else if(answer[i].isCombo=='N' && answer[i].customise == false){
					var c = 0;
                    //return;
					new Ajax.Request('/?p=ajax&get=itemDetails',{
						method: 'post',
						asynchronous: false,
						parameters: { variety: answer[i].variety, item: answer[i].item },
						onComplete: function(t){
							var data = t.responseText.evalJSON();
							if(data.hasSize){
								var params= {
									price : data.price[1],
									//size: i,
									size: answer[i].item,
									productName: data.productName,
									quantity: data.quantity,
									product:data.id,
									action:'addToCart',
									c:false
								};
							}
							else{
								var params = {
									price : data.price[1],
									size:'',
									productName: data.productName,
									quantity: data.quantity,
									product:data.id,
									action: 'addToCart',
									c: false
								};
							}

							new Ajax.Request('/?p=ajax&get=setOrder', {
								method: 'post',
								asynchronous: false,
								parameters: params,
                                onComplete: function(){
                                    for(var x=2;x<=answer[i].quantity;x++){
                                        new Ajax.Request('/?p=ajax&get=incrementOrder',{
                                            method: 'post',
                                            asynchronous: false,
                                            parameters: {
                                                product: answer[i].variety,
                                                sid: answer[i].t
                                            }
                                        });
                                    }
                                }
							});
							itmCnt++;

						}
					});//done
				}
				else if(answer[i].isCombo == 'Y'){//combos
					var c = 0;
                    t = answer[i].t;
                    displayOrder = answer[i].displayOrder;
                    size = answer[i].size;
                    qty = answer[i].quantity;
                    items = answer[i].items;
                    product = answer[i].product;
                    course = answer[i].course;
                    callsNeeded = answer[i].callsNeeded;



                    new Ajax.Request('/?p=ajax&get=dropCombo', {//start combo post
                        asynchronous: false,
                        method: 'post',
                        parameters: { item: 'size_'+size+'_0', product: product, t: t, action:'add' },
                        onComplete: function(){//end first call
                            c++;
                            new Ajax.Request( '/?p=ajax&get=dropCombo', {
                                asynchronous: false,
                                method: 'post',
                                parameters: {item: 'displayOrder_'+size+'_0', displayOrder: displayOrder, product: product, t: t, action: 'add'},
                                onComplete: function(){ //end second call
                                    c++;
                                    for( var j=0; j<items.length;j++ ){


                                        if( items[j].hasSelect == false ){

                                            itemType = items[j].type;
                                            itemNames = items[j].name;
                                            grIndex = items[j].grIndex;
                                            cnt = items[j].i;

                                            if( itemType == 'ci' ){
                                                placeOn = items[j].placeOn;
                                            }

                                            for(var x=0; x < itemNames.length; x++){
                                                    params = { item: itemType+'_'+itemNames[x]+'_'+cnt, product: product, t:t, action: 'add', grIndex: grIndex };
                                                    if(itemType == 'ci'){
                                                        params = {
                                                            item: itemType+'_'+itemNames[x]+'_'+cnt, product: product, t:t, action: 'add', placeOn: placeOn[x],grIndex: grIndex
                                                        };
                                                    }
                                                new Ajax.Request('/?p=ajax&get=dropCombo', {// start sending the customisation
                                                    asynchronous: false,
                                                    method: 'post',
                                                    parameters: params,
                                                    onComplete: function(){
                                                        c++;
                                                    }

                                                });//end customisation sending
                                            }
                                        }
                                        else{



                                            params = { item: 'combo_' + items[j].comboItem + '_' + items[j].i, product: product, t:t, action: 'add', itemCount: items[j].i, grIndex: items[j].groupIndex };


                                            new Ajax.Request('/?p=ajax&get=dropCombo', {// start sending the customisation
                                                    asynchronous: false,
                                                    method: 'post',
                                                    parameters: params,
                                                    onComplete: function(){
                                                        c++;
                                                    }
                                            });
                                        }
                                    }


                                    //last call to order creation
                                    if(c == callsNeeded){
                                        var _p = {'c': true, action: 'addToCart', product: product, course: course, isCombo: true, t: t};
                                        new Ajax.Request('/?p=ajax&get=setOrder', {
                                                asynchronous: false,
                                                method: 'post',
                                                parameters: _p,
                                                onComplete: function(){
                                                    for(var x=2;x<=qty;x++){
                                                        new Ajax.Request('/?p=ajax&get=incrementOrder',{
                                                            method: 'post',
                                                            parameters: {
                                                                product: product,
                                                                sid: t
                                                            },
                                                            asynchronous: false
                                                        });
                                                    }
                                                }
                                        });
                                        itmCnt++;
                                    }

                            }
                        });
                    }//end combo calls
                });
				}
			}

            if(x == true){
                if(itmCnt == answer.length){
                    $('indicator').hide();
                    // return;
                    if( modify == false )
                        window.location.href='/?p=checkout';
                    else if ( modify == true ){
                        showWarningNoClose('modifyHeader', messages.modifyHowTo);
                    }
                }
            }
		}
	});
}

function modify(order){
    new Ajax.Request('/?p=ajax&get=recentOrder',{
        method: 'post',
        parameters: {
            order: order
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(t){
            $('indicator').hide();

            if(t.responseText == 'ok'){
//                new Ajax.Request('/?p=ajax&get=displayOrder', {
//                    method: 'post',
//                    onComplete: function() { showWarningNoClose('modifyHeader', messages.modifyHowTo); }
//                });
//                window.location.href='/?p=menu';
            showWarningNoClose('modifyHeader', messages.modifyHowTo);
            }
            else{
                showWarning('oops', t.responseText);
            }
        }
    });
}

function incrementQuantity(product, sid){
    new Ajax.Request('/?p=ajax&get=incrementOrder',{
        method: 'post',
        parameters: {
            product: product,
            sid: sid
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
            showCart();
        }
    })
}
function decrementQuantity(product, sid){
    new Ajax.Request('/?p=ajax&get=decrementOrder',{
        method: 'post',
        parameters: {
            product: product,
            sid: sid
        },
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            $('indicator').hide();
            showCart();
        }
    })
}

function modifyItem(product, sid,isCombo,size){

    var p = '/?p=ajax&get=modifyItem';
    if(isCombo)
        p = '/?p=ajax&get=modifyComboItem';

    new Ajax.Updater('o',p,{
        method: 'post',
        parameters: {
            variety: product,
            sid: sid,
            item:size
        },
        evalScripts: true,
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(){
            showO(600);
            showClose();
            $('o').setStyle({padding: '0px'});
            $('indicator').hide();
        }
    });
}

function trash(here, item,t){
    new Ajax.Request('/?p=ajax&get=b',{
        method: 'post',
        parameters: {
            item: item,
            t: t
        }
    });

    new Ajax.Updater(here, '/?p=ajax&get=drop',{
        method: 'post',
        evalScripts: true,
        parameters: {
            item: item,
            t: t,
            action: 'remove'
        }
    });
}

function cTrash(here, item,t){
    new Ajax.Request('/?p=ajax&get=b',{
        method: 'post',
        parameters: {
            item: item,
            t: t
        }
    });

    new Ajax.Updater(here, '/?p=ajax&get=dropCombo',{
        method: 'post',
        evalScripts: true,
        parameters: {
            item: item,
            t: t,
            action: 'remove'
        }
    });
}

function takeDeal(dealId,dealType)
{
    new Ajax.Request('/?p=ajax&get=checkDeal',{
       method: 'post',
       onComplete: function(t){
           if(t.responseText=='ok'){
               if(dealType == 'priced' || dealType=='freeItem'){
                    new Ajax.Updater('o', '/?p=ajax&get=takeDeal',{
                        method: 'post',
                        parameters: {
                            deal: dealId
                        },
                        evalScripts: true,
                        onComplete: function(){
                            $('o').setStyle({padding:'0px'});
                            showO(523);
                            showClose();
                        }
                    }
                    );
                }
                else if(dealType == 'percent' || dealType == 'value' || dealType=='percentTotal' || dealType == 'timesOrder' || dealType=='percentTotalSelf' || dealType == 'valueTotal' || dealType == 'percentTakeoutDiscount' || dealType == 'valueTakeoutDiscount'){
                    new Ajax.Request('/?p=ajax&get=setDeal',{
                        method: 'post',
                        parameters: {
                            deal: dealId,
                            type: dealType,
                            action: 'deal'
                        },
                        onComplete: function(){
                            showCart()
                        }
                    })
                }
           }
           else{
               showWarning('oops', t.responseText);
           }
       }
    });
}

function formatPhone(oldPhone)
{
    var s = '';
    phone = oldPhone.replace(/[^0-9]+/g, '');
    if(phone.length == 10){
		var s1 = phone.substr(0,3);
		var s2 = phone.substr(3,3);
		var s3 = phone.substr(6);

		s = '('+s1+') ' + s2 + '-' + s3 ;
		return s;
	}
	return oldPhone;

}

function formatZip(zip)
{
    var s = '';
    zip = zip.replace(/ /g,'');
    if(zip.length > 0){
        if(zip.match(/\w\d\w-\d\w\d/))
            s = zip;
        else{
            var s1 = zip.substr(0,3);
            var s2 = zip.substr(3,3);

            s = s1 + '-' + s2;
        }
    }
    return s.toUpperCase();
}

function showActivation()
{
    new Ajax.Updater('o', '/?p=ajax&get=activationWindow',{
       method: 'post',
       evalScripts: true,
       onLoading: function(){
           $('indicator').show();
       },
       onComplete: function(){
           showO(500);
           showClose();
           $('indicator').hide();
       }
    });
}

//width
function showO(w)
{
     $('oc').show();
     $('o').appear();
     $('oc').setOpacity(.7);

     var h = $('o').getHeight();
     $('o').setStyle({
        'width':w + 'px',
        marginLeft:'-'+w/2+'px',
        marginTop:'-'+h/2+'px',
        top: '50%',

     });
}

function removeCoupon(){
    new Ajax.Request('/?p=ajax&get=couponFunctions',{
       method: 'post',
       parameters: {action: 'remove'},
       onLoading: function(){
           $('indicator').show();
       },
       onComplete: function(){
           $('indicator').hide();

           $('validIcon').hide();
           $('invalidIcon').hide();
       }
    });
}

function showNearby(){
   var i = 0;
   var div = new Element('div',{'class':'addressDisplay'});
   var ul = new Element('ul', {'style':'list-style-type:none'});

   ul.insert(new Element('li',{'class':'title'}).update(messages.chooseClosestResto));
   locations.each(function(e){
      var c = i%2==0 ? 'odd' : 'even';
      var li = new Element('li', {'class':c}).update(
            new Element('a',{'href':'#'}).update(
                e.name + ' - ' + e.address
            )
        );
    i++;
    ul.insert(li);
   });
   div.insert(ul)
   $('o').insert(div);

   showO(500);
   showClose();


}

function preload(images) {
    var i;

    for(i=0; i<=images.length-1; i++) {
        var imageObj = new Image();
        imageObj.src=images[i];
    }
}

function showRestoLocation(latitude, longitude)
{
    var r = Math.floor((Math.random()*100)+1);

    var div = new Element('div', {'id':'mapViewContainer'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers']['mapView']['s']+'") no-repeat 0 0', 'paddingTop':'50px', width: '524px', height: '550px'});
    var mapDiv = new Element('div', {'id':'mapView_'+r,'style':'width:100%; height:100%'});
    div.insert(mapDiv);

    $('o').insert(div);
    showO(images['headers']['mapView']['w']);
    $('o').setStyle({padding:'0px'});
    showClose();

//$('closeJSWindow')
    var center = new google.maps.LatLng(latitude, longitude);
    var myOptions = {
        zoom: 17,
        center: center,
        mapTypeId: google.maps.MapTypeId.ROADMAP
    };

    map = new google.maps.Map($('mapView_'+r), myOptions);
    var marker = new google.maps.Marker({
                        position: center,
                        map: map
                    });
var c = map.getCenter();
google.maps.event.trigger(map, 'resize');
map.setCenter(c);

}

function showChooseDelivery(t,redirectTo,logedIn,hasDelivery, hasTakeout)
{
    if(typeof(hasTakeout) == 'undefined')
        hasTakeout = 1;
    console.log(hasTakeout);

	if(userLanguage=='FR')
		redirectTo+='&lang=fr';

    $('o').update();
    var table = new Element('table', {'class':'landingTable','cellspacing':'0','cellpadding':'0'});
    var _tr = new Element('tr').insert( new Element('td', {'colspan':3}).insert(new Element('img',{'src':IMAGES_DIR+images.makeselection_header})) );

    var tr = new Element('tr');

    if(logedIn=='0')
        var tst = '$(\'aReorder\').observe(\'click\', function(event){ showLogin(\'account\'); event.stop();})';
    else{
    	p = 'account';
    	if(userLanguage=='FR')
    		p+='&lang=fr';
        var tst = '$(\'aReorder\').observe(\'click\', function(event){ window.location.href=\'/?p='+p+'\'; event.stop();})';
    }

    if(hasDelivery==1){
        tr.insert(new Element('td', {'class': 'img'}).insert(new Element('a',{'href':'#', 'id':'aDelivery', 'onmouseover':'$(\'aDeliveryImg\').src= \''+images['landing'][t]['delivery']['rol']+'\'', 'onmouseout':'$(\'aDeliveryImg\').src= \''+images['landing'][t]['delivery']['reg']+'\'','onclick':'if(hasDelivery){  new Ajax.Request(\'/?p=ajax&get=setBuyType\',{ method:\'post\', parameters: {action:\'setBuyType\', buyType: \'d\'}, onComplete: function(){ window.location.href=\'/?p='+redirectTo+'\'; }}); } else { showWarning(\'oops\', messages.goTakeoutNoDelivery) }'}).update(new Element('img',{'id':'aDeliveryImg','src': images['landing'][t]['delivery']['reg']}))));
    }
    else{
        tr.insert(new Element('td').insert('&nbsp;'));
    }

    if(hasTakeout == 1){
        tr.insert(new Element('td', {'class': 'img'}).insert(new Element('a',{'href':'#', 'id':'aTakeout', 'onmouseover':'$(\'aTakeoutImg\').src= \''+images['landing'][t]['takeout']['rol']+'\'', 'onmouseout':'$(\'aTakeoutImg\').src= \''+images['landing'][t]['takeout']['reg']+'\'','onclick':'new Ajax.Request(\'/?p=ajax&get=setBuyType\',{ method:\'post\', parameters: {action:\'setBuyType\', buyType: \'p\'}, onComplete: function(){ window.location.href=\'/?p='+redirectTo+'\'; }});'}).update(new Element('img',{'id':'aTakeoutImg','src': images['landing'][t]['takeout']['reg']}))));
    }
    else{
        tr.insert(new Element('td').insert('&nbsp;'));
    }
    tr.insert(new Element('td', {'class': 'img'}).insert(new Element('a',{'href':'#', 'id':'aReorder', 'onmouseover':'$(\'aReorderImg\').src= \''+images['landing'][t]['reorder']['rol']+'\'', 'onmouseout':'$(\'aReorderImg\').src= \''+images['landing'][t]['reorder']['reg']+'\'', 'onclick':tst}).update(new Element('img',{'id':'aReorderImg','src': images['landing'][t]['reorder']['reg']}))));

    table.insert(_tr);
    table.insert(tr);
    $('o').insert(table);

    preload([images['landing'][t]['delivery']['rol'], images['landing'][t]['takeout']['rol'], images['landing'][t]['reorder']['rol']]);
    $('o').setStyle({'padding':0});
    showClose();
    showO(864);
}

function showLogin(redirectTo)
{
	if( redirectTo == 'reset' )
        redirectTo = 'account';

	if(userLanguage=='FR')
		redirectTo+='&lang=fr';
    $('o').update();
    var div = new Element('div', {'id':'loginDiv'});
    div.setStyle({'background':'url(\''+IMAGES_DIR+images.signinHeader+'\') no-repeat center top', 'paddingTop':'50px'});
    var form = new Element('form', {'method':'post', 'action':'/?p=ajax&get=login','id':'loginForm','onsubmit':'submitLogin("'+redirectTo+'");return false;'});
    var ul = new Element('ul', {'class':'noType loginUL','style':'width:300px; margin:0 auto 20px'});

    //var aClose = new Element('a', {'href':'#','onclick':'hideOrderForm(); return false;','style':'position: absolute; top:5px; right: 5px;'}).update( new Element('img', {'src':IMAGES_DIR+images.cancel}) );

    var mailLabel = new Element('label', {'for':'loginEmail','style':'display: block'}).update(messages.email);
    var passLabel = new Element('label', {'for':'loginPassword','style':'display: block'}).update(messages.password);

    var mailField = new Element('input', {'type':'text','name':'email','id':'loginEmail','style':'width: 80%; height: 25px; line-height:25px;'});
    var passField = new Element('input', {'type':'password','name':'password','id':'loginPassword', 'style':'width: 80%; height:25px; line-height:25px;'});

    var liSignIn = new Element('li',{'style':'padding:15px 0 10px; font-weight: bold;'}).update(messages.pleaseSignIn);
    var liMessage = new Element('li',{'id':'loginMessages'});
    var liEmail = new Element('li');liEmail.insert(mailLabel);liEmail.insert(mailField);
    var liPass = new Element('li');liPass.insert(passLabel);liPass.insert(passField);

    var liRemember = new Element('li');
    liRemember.insert( new Element('input',{'type':'checkbox', 'name':'remember','value':'1','id':'rememberMe','style':'vertical-align: middle'}) );
    liRemember.insert( new Element('label', {'for':'rememberMe', 'style':'vertical-align: middle'}).update('&nbsp;'+messages.rememberMe) );

    var liLinks = new Element('li');
    liLinks.insert( new Element('a', {'href':'#', 'id':'forgotPass', 'style':'display: block; color: #000','onclick':'showForgotPass();return false;'}).update(messages.recoverPass) );
    liLinks.insert( new Element('a', {'href':'#', 'id':'registerUser', 'style':'display: block; font-weight: bold; color:#000; margin-top: 5px;','onclick':'showCreateAccount(\''+redirectTo+'\'); return false;'}).update(messages.registerUser) );

    var submitField = new Element('input',{'type':'image','src':IMAGES_DIR + images.loginContinue});
    var liSubmit = new Element('li');liSubmit.insert(submitField);

    ul.insert(liSignIn);
    ul.insert(liMessage);
    ul.insert(liEmail);
    ul.insert(liPass);
    ul.insert(liRemember);
    ul.insert(liSubmit);
    ul.insert(liLinks);

    form.insert(ul);
    div.insert(form);


    $('o').insert(div);
    $('o').setStyle({'padding':0});
    showO(356);
    showClose();
}

function submitLogin(redirectTo)
{
	if(userLanguage=='FR')
		redirectTo+='&lang=fr';

    $('loginForm').request({
        onLoading: function(){
            $('indicator').show();
	},
	onComplete: function(transport){
            $('indicator').hide();
            var data = transport.responseText.evalJSON();
            if(!data.logedin){
                $('loginMessages').update(data.error);
		$('loginMessages').addClassName('err');
            }
            else if(data.logedin){
                window.location.href='/?p='+redirectTo;
            }
        }
    });
}

function showForgotPass()
{
    $('o').update();
    var div = new Element('div', {'id':'recoverPassDiv'});
    div.setStyle({'background':'url(\''+IMAGES_DIR+images.recoverPass+'\') no-repeat center top', 'paddingTop':'50px'});

    var form = new Element('form', {'method':'post', 'action':'/?p=ajax&get=recoverPassword','id':'recoverForm','onsubmit':'recoverPassword();return false;'});
    var ul = new Element('ul', {'class':'noType loginUL','id':'ulRecover','style':'width:300px; margin:0 auto 20px'});

    var mailLabel = new Element('label', {'for':'recoverEmail','style':'display: block'}).update(messages.email);
    var fnameLabel = new Element('label', {'for':'recoverFname','style':'display: block'}).update(messages.fname);

    var mailField = new Element('input', {'type':'text','name':'email','id':'recoverEmail','style':'width: 80%; height: 25px; line-height:25px;'});
    var fnameField = new Element('input', {'type':'text','name':'fname','id':'recoverFname', 'style':'width: 80%; height:25px; line-height:25px;'});

    var liSignIn = new Element('li',{'id':'recoverMessages','style':'padding:15px 0 10px; font-weight: bold;'}).update(messages.pleaseEnterInfoBelow);

    var liFname = new Element('li', {'id':'liFname'});liFname.insert(fnameLabel);liFname.insert(fnameField);
    var liEmail = new Element('li', {'id':'liEmail'});liEmail.insert(mailLabel);liEmail.insert(mailField);


    var submitField = new Element('input',{'type':'image','src':IMAGES_DIR + images.loginContinue});
    var liSubmit = new Element('li', {'id':'liSubmit'});liSubmit.insert(submitField);

    ul.insert(liSignIn);
    ul.insert(liFname);
    ul.insert(liEmail);
    ul.insert(liSubmit);

    form.insert(ul);
    div.insert(form);

    $('o').insert(div);
    $('o').setStyle({'padding':0});
    showO(357);
    showClose();
}

function recoverPassword()
{
    $('recoverForm').request({
        onLoading: function(){
            $('indicator').show();
        },
        onComplete: function(t){
            var data = t.responseText.evalJSON();
            if(data.error == true){
                $('recoverMessages').update(data.message);
                $('recoverMessages').addClassName('err');
            }
            else if(data.error == false){
                $w('liFname liEmail liSubmit').each(function(f){$(f).remove();});

                $('recoverMessages').update(data.message);
                if($('recoverMessages').hasClassName('err'))
                    $('recoverMessages').removeClassName('err')

                var liPic = new Element('li', {'id':'liPic','style':'text-align: center'});
                liPic.update( new Element('img', {'src':IMAGES_DIR + images.recoverPassEmail}) );
                $('ulRecover').insert(liPic);
            }

            $('indicator').hide();
        }
    });
}

function showCreateAccount(redirectTo)
{
   new Ajax.Updater('o','/?p=ajax&get=createAccount',{
       method: 'post',
       parameters: {redirectTo: redirectTo},
       evalScripts: true,
       onComplete: function(){
            $('o').setStyle({padding:0, position: 'absolute'});
            showO(765);
            showClose();
       }
   });
}

function showWarning(header, text)
{
    $('o').update();
    var div = new Element('div',{'id':'warningDivContent'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers'][header]['s']+'") no-repeat 0 0', 'paddingTop':'50px'});

    var divBody = new Element('div',{'id':'warningDivBody'}).update(text);

    div.insert(divBody);
    $('o').insert(div);
    $('o').setStyle({'padding':'0px'});
    showO(images['headers'][header]['w']);
    showClose();

}
function showWarningNoClose(header, text)
{
    $('o').update();
    var div = new Element('div',{'id':'warningDivContent'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers'][header]['s']+'") no-repeat 0 0', 'paddingTop':'50px'});

    var divBody = new Element('div',{'id':'warningDivBody'}).update(text);

    div.insert(divBody);
    $('o').insert(div);
    $('o').setStyle({'padding':'0px'});
    showO(images['headers'][header]['w']);
}

function restaurantClosed(text)
{
    var div = new Element('div',{'id':'warningDivContent'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers']['restoClosed']['s']+'") no-repeat 0 0', 'paddingTop':'50px'});

//    var closeLink = new Element('a', {'href':'#', 'onclick':'showOrderForm(); retur false;'}).update(new Element('img', { 'src':IMAGES_DIR + images.cancel }))
    var divBody = new Element('div',{'id':'warningDivBody','style':'padding: 10px 30px; font-size:14px'}).update(text);

    // var placeOrder = new Element('a', {'href':'#', 'id':'closedPlaceOrder','style':'margin: 10px auto','onclick':'hideOrderForm(); return false;'}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['restoClosed'][0]}));
    var placeOrder = new Element('a', {'href':'#', 'id':'closedPlaceOrder','style':'margin: 10px auto','onclick':'hideOrderForm(); return false;'}).update(new Element('img', {'src':'images/nodelivery/' + userLanguage.toLowerCase() + '/view.png'}));
    var noThanks = new Element('a', {'href':'/', 'id':'closedNoThanks', 'style':''}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['restoClosed'][1]}));
    var p = new Element('p',{'style':'text-align:center'});

    p.insert(placeOrder);
    p.insert(noThanks);

    if (r == 808) {
        var href = new Element('a', {'href':'http://baseline.milanopizzeria.ca', 'id':'order_baseline', 'style':'display: block;'}).update('You can order from our Baseline location by clicking here');
        //p.insert(href);
    }


    divBody.insert(p);

    div.insert(divBody);


    $('o').insert(div);
    $('o').setStyle({'padding':'0px'});
    showO(images['headers']['restoClosed']['w']);
}

function noDelivery(text,redirect, hasTakeout)
{
console.log(hasTakeout);
	if(userLanguage=='FR')
		redirect+='&lang=fr';

    var div = new Element('div',{'id':'warningDivContent'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers']['noDelivery']['s']+'") no-repeat 0 0', 'paddingTop':'50px'});

//    var closeLink = new Element('a', {'href':'#', 'onclick':'showOrderForm(); retur false;'}).update(new Element('img', { 'src':IMAGES_DIR + images.cancel }))
    var divBody = new Element('div',{'id':'warningDivBody','style':'padding: 10px 30px; font-size:14px'}).update(text);

    var placeOrderTakeout = new Element('a', {'href':'#', 'id':'closedPlaceOrder','style':'display: block; margin: 10px 0','onclick':'new Ajax.Request(\'/?p=ajax&get=setBuyType\',{ method:\'post\', parameters: {action:\'setBuyType\', buyType: \'p\'}, onComplete: function(){ window.location.href=\'/?p='+redirect+'\'; }});'}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['noDelivery'][0]}));
    var noThanks = new Element('a', {'href':'#', 'id':'closedNoThanks', 'style':'display: block','onclick':'hideOrderForm(); return false;'}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['noDelivery'][1]}));


    if(hasTakeout == true)
        divBody.insert(placeOrderTakeout);
    divBody.insert(noThanks);


    div.insert(divBody);


    $('o').insert(div);
    $('o').setStyle({'padding':'0px'});
    showO(images['headers']['noDelivery']['w']);
    showClose();
}

function s()
{
    var pco = $('subWraper').cumulativeOffset().top;
    var pcso = $('subWraper').cumulativeScrollOffset().top;
    var loadCart = $('loadCart').getHeight();

    var dealsDiv = 0;
    if($('menu_deals'))
        dealsDiv = $('menu_deals').getHeight();
    var leftHeight = loadCart + dealsDiv;

    if(pcso > leftHeight)
    {
        var newH = pcso - loadCart+210;
        $('loadCart').setStyle({
            position:'fixed',
            'top':'0px'
            });
    }
    else
    {
        if($('menu_deals'))
            $('menu_deals').setStyle({position: ''});
        $('loadCart').setStyle({
            position:'',
            'top':'0px'
        });
    }
}

function filterOrders(address, maxOrders)
{
    var cnt=0;
    $$('#pastOrdersContainer div').each(
        function(e){
            $(e).hide();
            if(maxOrders > 4){
                for(var i=0;i<=4;i++){
                    $('orderfrom_'+address+'_'+i).show();
                }
            }
            else{

                for(var i=0;i<maxOrders;i++){
                    $('orderfrom_'+address+'_'+i).show();
                }
            }
        }
    );
    if(maxOrders < 5){
        $('showMoreOrders').hide();
    }else{
        $('showMoreOrders').show();
    }
}

function showAboutCloseWarning(header,text)
{
    $('o').update();
    var div = new Element('div',{'id':'warningDivContent'});
    div.setStyle({'background':'url("'+IMAGES_DIR+images['headers'][header]['s']+'") no-repeat 0 0', 'paddingTop':'50px'});

    var divBody = new Element('div',{'id':'warningDivBody'}).update(text);

    var placeOrder = new Element('a', {'href':'#', 'id':'closedPlaceOrder','style':'margin: 10px auto','onclick':'hideOrderForm(); return false;'}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['restoClosed'][0]}));
    var noThanks = new Element('a', {'href':'/', 'id':'closedNoThanks', 'style':''}).update(new Element('img', {'src':IMAGES_DIR + images['aditional']['restoClosed'][1]}));
    var p = new Element('p',{'style':'text-align:center'});

    p.insert(placeOrder);
    p.insert(noThanks);
    divBody.insert(p);

    div.insert(divBody);
    $('o').insert(div);
    $('o').setStyle({'padding':'0px'});
    showO(images['headers'][header]['w']);
    showClose();
}

function disableAutocomplete(){
    var inputs = document.body.getInputs();
    if(inputs){
        inputs.invoke('autofill','off');
    }
}


function displayTheWindow(paymentType, orderId){
//    new Ajax.Updater('o','/?p=ajax&get=pay',{
//       method: 'post',
//       parameters: {paymentType: paymentType, orderId: orderId},
//       onLoading: function(){
//         $('indicator').show();
//       },
//       onComplete: function(){
//           showO(600);
//           showClose();
//           $('indicator').hide();
//       }
//    });
    var win = window.open('http://menu.localhost.ca/payment.php?order='+orderId+'&p=cc','payWin');
    win.blur();
}

function confirmAddress(goToAddress, ops){

	checked = false;
	$$('#confirmAddress input[type="radio"]').each(function(e){
		if($(e.id).checked){
			checked = true;
			id = e.id;
		}
	});

	if(checked){
		new Ajax.Request('/?p=ajax&get=__',{
			method: 'post',
			parameters: {address: $F(id)},
			evalScripts:true,
            asynchronous: false,
			onComplete: function(data){
				d = data.responseText.evalJSON();

				if(d.okToUse == false){
					$('errConfirmAddress').update(errAddrMsg).highlight();
				}
				else if(d.okToUse == true){
					new Ajax.Request('/?p=ajax&get=placeOrder',{
		    			method: 'post',
		    			parameters: window.postParam,
		    			evalScripts: true,
		    			onComplete: function(transport){
		    				t = transport.responseText.evalJSON();
		    				if(t.error == false){
		    					window.location.href = goToAddress;
		    				}
		    				else{
		    					$('o').update();
		    					h3 = new Element('h3', {'class':'confirmAddressH3', 'style':'height: 48px; text-indent: -9999px; display: block; background: url(\''+IMAGES_DIR+ops+'\') no-repeat; margin-bottom: 20px'}).update('Oops');
								container = new Element('div', {'id':'confirmAddress','class':'confirmAddress', 'style':'border:1px solid #000;  background-color: #fff;width: 357px'});
								container.insert(h3);
								p = new Element('p', {'style':'margin: 10px 0; padding: 0 5px'}).update(messages.postError);
								container.insert(p);

								$('o').insert(container);
								showO(357);
								showClose();
		    				}
		    			}
		    		});
//					window.location.href=goToAddress;
				}
			}
    	});
	}
	else{
		$('errConfirmAddress').update('Please confirm address');
	}

	return false;
}

function setDeliveryHour(e){
    new Ajax.Request('/?p=ajax&get=setDeliveryHour', {
        method: 'post',
        parameters: {time: e.value},
    })
}




function placeUpsellOrder(id, i, c, type)
{
    if(type == 'r'){
        if(c){
            new Ajax.Updater('o', '/?p=ajax&get=nOrder',{
                method: 'post',
                parameters: {
                    variety: id,
                    item: i,
                    goTo: 'checkout'
                },
                evalScripts: true,
                onLoading: function(){
                    $('indicator').show();
                },
                onComplete: function(){
                    $('o').setStyle({padding: '0px'});
                    showO(619);
                    showClose();
                    $('indicator').hide();
                }
            });
        }
        else{
            new Ajax.Request('/?p=ajax&get=itemDetails',{
                method: 'post',
                parameters: {
                    variety: id,
                    item: i
                },
                onLoading: function(){
                    $('indicator').show();
                },
                onComplete: function(t){
                    var data = t.responseText.evalJSON();
                    if(data.hasSize){
                        var params= {
                            price : data.price[1],
                            size: i,
                            productName: data.productName,
                            quantity: data.quantity,
                            product:data.id,
                            action:'addToCart',
                            c:false
                        };
                    }
                    else{
                        var params = {
                            price : data.price[1],
                            size:'',
                            productName: data.productName,
                            quantity: data.quantity,
                            product:data.id,
                            action: 'addToCart',
                            c: false
                        };
                    }
                    new Ajax.Request('/?p=ajax&get=setOrder',{
                        method: 'post',
                        parameters: params,
                        evalScripts: true,
                        onComplete: function(){
                            showCheckoutCart();
                        }
                    });

                    $('indicator').hide();
                }
            });
        }
    }
    else if(type == 'c'){
        new Ajax.Updater('o', '/?p=ajax&get=nOrderCombo',{
            method: 'post',
            parameters: {
                variety: id,
                item: i,
                goTo: 'checkout'
            },
            evalScripts: true,
            onLoading: function(){
                $('indicator').show();
            },
            onComplete: function(){
                $('o').setStyle({padding: '0px'});
                showO(619);
                showClose();
                $('indicator').hide();
            }
        });
    }
}

function takeDealUpsell(dealId,dealType)
{
    new Ajax.Request('/?p=ajax&get=checkDeal',{
       method: 'post',
       onComplete: function(t){
           if(t.responseText=='ok'){
               if(dealType == 'priced' || dealType=='freeItem'){
                    new Ajax.Updater('o', '/?p=ajax&get=takeDeal',{
                        method: 'post',
                        parameters: {
                            deal: dealId,
                            goTo: 'checkout'
                        },
                        evalScripts: true,
                        onComplete: function(){
                            $('o').setStyle({padding:'0px'});
                            showO(523);
                            showClose();
                        }
                    }
                    );
                }
                else if(dealType == 'percent' || dealType == 'value' || dealType=='percentTotal' || dealType == 'timesOrder' || dealType=='percentTotalSelf' || dealType == 'valueTotal' || dealType == 'percentTakeoutDiscount' || dealType == 'valueTakeoutDiscount'){
                    new Ajax.Request('/?p=ajax&get=setDeal',{
                        method: 'post',
                        parameters: {
                            deal: dealId,
                            type: dealType,
                            action: 'deal'
                        },
                        onComplete: function(){
                            showCheckoutCart()
                        }
                    })
                }
           }
           else{
               showWarning('oops', t.responseText);
           }
       }
    });
}