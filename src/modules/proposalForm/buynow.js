/* eslint-disable */
var WebsiteUrl = window.location.origin + '/'
var IsProposerSame = true
var ValueMaster = {}
var ValidateGroupErrorMsg = ''
$(document).ready(function () {
    if (getQdict('AppNo') != undefined) {
        $('#appNo').html(getQdict('AppNo'))
    }
    if ($('#PremiumPaid').val() == '1') {
        $('#spnPremiumPaid').removeClass('hide')
    } else {
        $('#spnShare').removeClass('hide')
    }
    GetInitialDataCall()
})

async function GetInitialDataCall() {
    await GetInitialData()
}

function GetInitialData() {
    showLoader()
    var obj = {}
    obj.AppNo = $('#ApplicationNo').val()
    POSTRequest(WebsiteUrl + 'ProposalForm/GetInitialData', obj)
        .then(function (response) {
            let data = JSON.parse(response)

            $('#hdnProductId').val(data.ProductID)
            $('#HdnCategory').val(data.CategoryType)
            $('#HdnProdPremData').val(data.ProdPremDetals)
            $('#UniqueId').val(data.UniqueId)
            $('#HdnAPPID').val(data.APPID)
            $('#hdnControls').val(data.PForm)
            $('#hdnLists').val(data.PValue)
            $('#hdnQueryConditionMaster').val(data.PQueryConditionMaster)
            $('#hdndefaultValues').val(data.defaultValue)
            $('#hdnSavedInfo').val(data.SavedInfo)
            $('#IsSameProposer').val(data.IsSameProposer)
            ready()
            hideLoader()
        })
        .catch(function (err) {
            hideLoader()
            PageLoadError(
                '',
                'We have encountered a problem while trying to load this page for you'
            )
        })
}

var controls = ''
var SavedInfo = ''
var stepmaster = ''
var QueryConditionMaster = ''
var height = []
function ready() {
    controls = $.parseJSON($('#hdnControls').val())
    ControlsDefaultValue = $.parseJSON($('#hdndefaultValues').val())
    SavedInfo = $.parseJSON($('#hdnSavedInfo').val())
    QueryConditionMaster = $.parseJSON($('#hdnQueryConditionMaster').val())
    IsProposerSame = $.parseJSON($('#HdnProdPremData').val())['SAMEPROPOSER']

    //var proposaltype = $.grep(controls, function (f) { return f.ControlId.toUpperCase() == 'DRD_PROPOSALTYPE'; })[0].DefaultValue;
    //IsProposerSame = proposaltype == 'I';
    fileuploadDesign()

    if ($('#hdnLists').val() != '' && $('#hdnLists').val() != '[]') {
        var lst = new ListValues(0, 'CheckBox')
        ValueMaster = $.parseJSON($('#hdnLists').val())
        $.each(ValueMaster, function () {
            if (lst.ControlId != this.ControlId) {
                if (lst.ControlId != 0) {
                    Lists.push(lst)
                }
                lst = new ListValues(0, 'CheckBox')
                lst.list = []
            }

            lst.ProductId = $('#hdnProductId').val()
            lst.ControlId = this.ControlId
            lst.StepID = this.StepID

            if (lst.Sequence == 0) {
                $.each(controls, function () {
                    if (this.ControlId == lst.ControlId)
                        lst.Sequence = this.Sequence
                })
            }
            lst.list.push([
                this.Value,
                this.Display,
                this.DefaultSelected,
                this.DisplaySequence,
            ])
        })
        if (lst.ControlId != 0) {
            Lists.push(lst)
        }
    }
    //    setTimeout(function () {
    //    $("#Drd_SelectGoal").change(function () {
    //        setTimeout(function () {
    //            AutoAlign();
    //        },500)
    //    })
    //}, 500);
    if ($('#hdnControls').val() != '' && $('#hdnControls').val() != '[]') {
        let loopList = null
        $.each(
            _.filter(controls, function (i) {
                return i.ControlType == 'Page'
            }),
            function (i) {
                Controls.push(this)
                DisplayControl(this, 1, 'sortable')

                // Create Div and Repeater First then controller
                loopList = _.chain(controls)
                    .filter(
                        (i) =>
                            i.ParentId == this.ControlId &&
                            (i.ControlType == 'Group' ||
                                i.ControlType == 'Repeater')
                    )
                    .sortBy((i) => i.Sequence)
                    .flatten()
                    .value()
                $.each(loopList, function (i) {
                    Controls.push(this)
                    DisplayControl(this, 0, 'binddiv' + this.ParentId)
                })
            }
        )

        //Create control
        loopList = _.filter(controls, function (i) {
            return (
                i.ControlType != 'Page' &&
                i.ControlType != 'Group' &&
                i.ControlType != 'Repeater'
            )
        })
        $.each(loopList, function (i) {
            Controls.push(this)
            DisplayControl(this, 0, 'binddiv' + this.ParentId)
        })
    }

    if (
        $('#hdndefaultValues').val() != '' &&
        $('#hdndefaultValues').val() != '[]'
    ) {
        $.each(ControlsDefaultValue, function () {
            var fieldInput = $('#' + this.ControlId)
            //var fieldValue = this.Defaultvalue;
            var IsEditable = this.IsEditable
            var Isvisible = this.Isvisible
            if (fieldInput.length != 0) {
                //var controltype = fieldInput.attr( 'controltype' );

                //if ( controltype == 'Text' || controltype == 'TextArea' )
                //{
                //    $( fieldInput ).val( fieldValue ).keyup();
                //}
                //else if ( controltype == 'Dropdown' )
                //{
                //    $( fieldInput ).find( "option[value='" + fieldValue + "']" ).attr( 'selected', 'selected' ).trigger( 'change' )
                //}
                //else if ( controltype == 'DOB' || controltype == 'Date' )
                //{

                //    $( fieldInput ).val( fieldValue ).trigger( 'change' );
                //    var nomDob = $( "#TxtNomDOB" ).val();
                //    $( "#ageTxtNomDOB" ).val( calculateAge( nomDob ) );
                //    $( "#TxtNomDOB" ).trigger( 'change' );
                //    var AppoDob = $( "#TxtApoDOB" ).val();
                //    $( "#ageTxtApoDOB" ).val( calculateAge( AppoDob ) );
                //    $( "#TxtApoDOB" ).trigger( 'change' );

                //}
                //else if ( controltype == 'Radio' )
                //{
                //    // alert(Defaultvalue);
                //}
                IsEditable
                    ? $(fieldInput).removeAttr('disabled')
                    : $(fieldInput).attr('disabled', 'disabled')
                Isvisible
                    ? $('#controldiv' + this.ControlId).removeClass('hide')
                    : $('#controldiv' + this.ControlId).addClass('hide')
            }
        })
    }

    $('#Txt_AppointeeDOB').attr(
        'data-date-end',
        moment().subtract(18, 'years').format('DD/MM/YYYY')
    )
    $('#Drd_PayerDOB').attr(
        'data-date-end',
        moment().subtract(18, 'years').format('DD/MM/YYYY')
    )

    initDateFields()
    eventHandlers()
    amountInput()
    $('input[type="text"],input[type="radio"], input[type="checkbox"], select')
        .trigger('change')
        .change()
    prefillData()
    changeTheme('Default')

    //$('.input-label').each(function () {
    //     if ($(this).height() > 20) {
    //         $(this).css("height", "auto")
    //     } else {
    //         $(this).css("height", "1rem")
    //     }
    // });
    // Align Control label Height

    setTimeout(function () {
        //AutoAlign();
    }, 100)

    $('.RepeaterDiv')
        .not('#controldivRepeaterNominee')
        .find('.input-label span')
        .each(function () {
            $(this).hide()
        })
}

function eventHandlers() {
    $('#sortable').on(
        'change',
        'input, select, checkbox, textarea',
        function () {
            QueryControlChange(this)
        }
    )

    $(window).on('resize', function () {
        var win = $(this) //this = window
        if (win.width() < 767) {
            $('.toggleSign').text('-')
            $('.mobToggleDiv').css('display', 'none')
        } else {
            $('.toggleSign').text('')
            $('.mobToggleDiv').css('display', 'block')
        }
    })

    if ($(window).width() < 767) {
        $('.toggleSign').text('-')
        $('.mobToggleDiv').css('display', 'none')
    }
    $('.preCompHead').click(function () {
        if ($(window).width() < 767) {
            if ($('.toggleSign').text() == '-') {
                $('.toggleSign').text('+')
            } else {
                $('.toggleSign').text('-')
            }
            $('.mobToggleDiv').toggle()
        } else {
            $('.toggleSign').text('')
            $('.mobToggleDiv').css('display', 'block')
        }
    })

    $('[data-toggle="tooltip"]').tooltip()
    $('input[name="number"]').on('keypress keyup change', function (event) {
        $(this).val(
            $(this)
                .val()
                .replace(/[^\d].+/, '')
        )
        if (event.which < 48 || event.which > 57) {
            event.preventDefault()
        }
    })

    $('input[name="pincode"]').on('keypress keyup change', function (e) {
        var regex = new RegExp('^[a-zA-Z0-9]+$')
        var key = String.fromCharCode(e.which ? e.which : e.keyCode)
        if (!regex.test(key)) {
            event.preventDefault()
            return false
        }
    })

    $('input[name="mobileno"]').on('keypress keyup change', function (e) {
        var regex = new RegExp('^[+0-9]')
        var key = String.fromCharCode(e.which ? e.which : e.keyCode)
        if (!regex.test(key)) {
            event.preventDefault()
            return false
        }
    })

    $('input[name="DOB"],input[name="DATE"]').on(
        'keypress keyup change',
        function (event) {
            $(this).val(
                $(this)
                    .val()
                    .replace(/[^0-9 -]/g, '')
            ) //allow only digits and -
        }
    )

    $('input[name="string"],textarea[name="string"]').on(
        'keypress keyup change',
        function (e) {
            if (!/[a-z ]/i.test(String.fromCharCode(e.keyCode))) {
                e.preventDefault()
                return false
            }
        }
    )

    $('input[name="Aadhar"]').on('keypress keyup change', function () {
        var value = $(this).val()
        value = value
            .replace(/\D/g, '')
            .split(/(?:([\d]{4}))/g)
            .filter((s) => s.length > 0)
            .join('-')
        $(this).val(value)
    })

    $('input[name="pan"]').on('keyup change', function (evt) {
        $(this).val(function (_, val) {
            return val.toUpperCase()
        })
    })
    $('input[name="pan"]').on('keypress change', function (e) {
        if ($('#TxtPanNo').val().length == 0) {
            var k = e.which
            var ok =
                (k >= 65 && k <= 90) || // A-Z
                (k >= 97 && k <= 122) || // a-z
                (k >= 48 && k <= 57) // 0-9

            if (!ok) {
                e.preventDefault()
            }
        }
    })
    $('.ucase').on('change', function (evt) {
        $(this).val(function (_, val) {
            return val.toUpperCase()
        })
    })

    $('.otpFld').on('keyup', function () {
        if ($(this).val()) {
            $(this).next().focus()
        }
    })

    //On change of Pincode bind state and district
    $('.pincode').on('blur', function (e) {
        let id = e.target.id
        let pin = $(this).val()
        let len = $(this).val().length
        if (['TxtPincode', 'TxtPincodePH'].includes(id)) {
            // if country is india, only then prefill on basis of Pincode
            let country =
                id == 'TxtPincode'
                    ? $('#Drd_CountryOfResidence').val()
                    : $('#Drd_CountryOfResidencePH').val()
            if (country != '' && country.toUpperCase().trim() == 'IN') {
                if (pin != '' && len == 6 && $('#Error' + id).is(':hidden'))
                    PinCodeApiCall(pin, id)
            }
        } else if (pin != '' && len == 6 && $('#Error' + id).is(':hidden'))
            PinCodeApiCall(pin, id)
    })
    //if country is not india then remove the disabled attribute of fields
    $('#Drd_CountryOfResidence,#Drd_CountryOfResidencePH').on(
        'blur',
        function (e) {
            let id = e.target.id
            id == '#Drd_CountryOfResidence'
                ? $('#DrdState,#TxtCity').removeAttr('disabled')
                : $('#DrdPStatePH,#TxtPCityPH').removeAttr('disabled')
            if (id == '#Drd_CountryOfResidence') {
                $('#TxtPincode,#TxtCity').val('')
                $('#DrdState').val('-1')
            } else {
                $('#DrdPStatePH,#TxtPCityPH').val('')
                $('#DrdPStatePH').val('-1')
            }
        }
    )
    //Prefill Bank name on basis of IFSC Code
    $('#Txt_PayerBankIFSCCode').on('blur', function () {
        let ifsc = $(this).val()
        if (ifsc != '') IfscApiCall(ifsc)
    })
    $('.nominee').on('keyup', function (e) {
        $('#RepeaterNominee')
            .find('.RepeaterBtn')
            .removeClass('button-bordered')
            .addClass('button-filled')

        $(this).parents('.RepeaterDiv').find('.RepeaterBtn')[0].value = 'SAVE'
    })
    //If Single then remove Wife Option from Nominee RelationShip Drp
    $('#Drd_MaritalStatus').on('change', function () {
        if (
            $('#Drd_MaritalStatus').val() == 'S' ||
            $('#Drd_MaritalStatus').val() == 'W'
        ) {
            $("#Drd_NomineeRelation option[value='Wife']").attr(
                'disabled',
                'disabled'
            )
            $("#Drd_NomineeRelation option[value='Husband']").attr(
                'disabled',
                'disabled'
            )
        } else {
            $("#Drd_NomineeRelation option[value='Wife']").removeAttr(
                'disabled',
                'disabled'
            )
            $("#Drd_NomineeRelation option[value='Husband']").removeAttr(
                'disabled',
                'disabled'
            )
        }
    })
}
function getkey(params, keyname) {
    try {
        v = params
            .filter(function (e) {
                return e.Key.toUpperCase() == keyname.toUpperCase()
            })
            .map(function (a) {
                return a.Value
            })[0]

        return v
    } catch (err) {
        return 0
    }
}
function QueryControlChange(ctrl) {
    setTimeout(function () {
        //AutoAlign();
    }, 100)

    ctrl = $(ctrl)
    if ($($(ctrl)[0]).attr('type') == 'checkbox') {
        ctrl = $(ctrl).parent().parent()
    }

    if ($($(ctrl)[0]).attr('type') == 'radio') {
        var el = $(ctrl).parent()
        while (!el.hasClass('radioButton')) {
            el = el.parent()
        }
        ctrl = el
    }
    var condAct = $.grep(QueryConditionMaster, function (f) {
        return f.ControlIdChange == ctrl[0].id
    })
    try {
        DoQueryAction(condAct)
    } catch (ex) {
        // console.log("Error in QueryConditionChange -  Error  -" + ex);
        //throw ex;
    }
}

function DoQueryAction(condAct) {
    var Allopr = ''
    var lstOpr = []
    var opr = ''
    for (var i = 0; i < condAct.length; i++) {
        var con = condAct[i]
        //var controltype =
        //opr = $.grep(oprs, function (o) {
        //    return o[0] == con.Operation;
        //})[0];
        Allopr = condAct[i].Action
        lstOpr = Allopr.split('|')
        var Query = condAct[i].Query
        var result = eval(Query)
        for (var j = 0; j < lstOpr.length; j++) {
            opr = lstOpr[j]
            if (opr == 'attribute') {
                Query
            } else {
                if (result) {
                    switch (opr) {
                        case 'show':
                            $('#' + con.ControlIdAction).show()
                            $('#controldiv' + con.ControlIdAction).show()
                            $('#parentControlDiv' + con.ControlIdAction).show()
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    " input[type='radio']"
                            )
                                .prop('checked', true)
                                .trigger('change')
                            break
                        case 'hide':
                            $('#' + con.ControlIdAction).hide()
                            $('#controldiv' + con.ControlIdAction).hide()
                            $('#parentControlDiv' + con.ControlIdAction).hide()
                            if (
                                $(
                                    '#controldiv' +
                                        con.ControlIdAction +
                                        " input[type='radio']"
                                ).length > 0
                            ) {
                                let defaultValue =
                                    _.filter(ValueMaster, function (x) {
                                        return (
                                            x.ControlId ==
                                                con.ControlIdAction &&
                                            x.DefaultSelected == true
                                        )
                                    })[0]?.Value ?? ''
                                if (
                                    defaultValue !== undefined ||
                                    defaultValue !== ''
                                ) {
                                    $(
                                        '#controldiv' +
                                            con.ControlIdAction +
                                            " input[type='radio'][value='" +
                                            defaultValue +
                                            "']"
                                    )
                                        .prop('checked', true)
                                        .trigger('change')
                                } else {
                                    $(
                                        '#controldiv' +
                                            con.ControlIdAction +
                                            " input[type='radio']"
                                    )
                                        .prop('checked', true)
                                        .trigger('change')
                                }
                            }
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    " input[type='checkbox']"
                            ).prop('checked', '')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    ' input:not([type=radio],[type=button])'
                            ).val('')
                            $(
                                '#controldiv' + con.ControlIdAction + ' select'
                            ).val('-1')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    ' textarea'
                            ).val('')
                            $(
                                '#RepeaterTable' +
                                    con.ControlIdAction +
                                    ' tbody'
                            ).html('')
                            break
                        case 'enable':
                            //$("#controldiv" + con.ControlIdAction + " input").removeAttr("readonly");
                            $(
                                '#controldiv' + con.ControlIdAction + ' input'
                            ).removeAttr('disabled')
                            $(
                                '#controldiv' + con.ControlIdAction + ' select'
                            ).removeAttr('disabled')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    ' textarea'
                            ).removeAttr('disabled')
                            break
                        case 'disable':
                            //$("#controldiv" + con.ControlIdAction + " input").attr("readonly", "readonly");
                            $(
                                '#controldiv' + con.ControlIdAction + ' input'
                            ).attr('disabled', 'disabled')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    ' textarea'
                            ).attr('disabled', 'disabled')
                            $(
                                '#controldiv' + con.ControlIdAction + ' select'
                            ).attr('disabled', 'disabled')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    " input[type='radio']"
                            ).prop('checked', '')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    " input[type='checkbox']"
                            ).prop('checked', '')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    " input[type!='button']"
                            ).val('')
                            $(
                                '#controldiv' + con.ControlIdAction + ' select'
                            ).val('-1')
                            $(
                                '#controldiv' +
                                    con.ControlIdAction +
                                    ' textarea'
                            ).val('')
                            $(
                                '#RepeaterTable' +
                                    con.ControlIdAction +
                                    ' tbody'
                            ).html('')
                            break
                        case 'required':
                            $('#' + con.ControlIdAction).addClass('required')
                            var starText = $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .text()
                                .replace(/\*/g, ' ')
                            $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .text('')
                            //$("#controldivTxtAppointeeDOB").find('.lbl_font').text('');
                            $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .append(
                                    starText +
                                        '<span style="color:red;">*</span>'
                                )
                            break
                        case 'notrequired':
                            $('#' + con.ControlIdAction).removeClass('required')
                            var starText = $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .text()
                                .replace(/\*/g, ' ')
                            $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .text('')
                            $('#' + con.ControlIdAction)
                                .parents()
                                .siblings('.lbl_font')
                                .append(starText)
                            break
                        case 'copy':
                            let controlSelector = $('#' + con.ControlIdAction)
                            if (
                                $('#' + con.PrePopulateValue) == undefined ||
                                $('#' + con.PrePopulateValue).val() == undefined
                            ) {
                                //To check Radio Button
                                if (
                                    $(
                                        'input:radio[name="radio' +
                                            con.ControlIdAction +
                                            '"]'
                                    ).length > 0
                                ) {
                                    controlSelector = $(
                                        'input:radio[name="radio' +
                                            con.ControlIdAction +
                                            '"][value="' +
                                            con.PrePopulateValue +
                                            '"]'
                                    )
                                    controlSelector.prop('checked', true)
                                } else {
                                    controlSelector.val(con.PrePopulateValue)
                                }
                            } else {
                                controlSelector.val(
                                    $('#' + con.PrePopulateValue).val()
                                )
                            }
                            controlSelector.trigger('change')
                            controlSelector.trigger('keyup')
                            controlSelector.trigger('onfocus')
                            break
                        case 'attribute':
                            condAct[i].Query
                            break
                        case 'calculate':
                            var value = Calculate(con.CalculateFormula)
                            if (value != '')
                                $('#' + con.ActionControl).val(value)
                            break
                    }
                } else {
                    $('#' + con.ControlIdAction).show()
                    $('#controldiv' + con.ControlIdAction).show()
                    $('#parentControlDiv' + con.ControlIdAction).show()
                    $(
                        '#controldiv' + con.ControlIdAction + ' input'
                    ).removeAttr('readonly')
                    $(
                        '#controldiv' + con.ControlIdAction + ' input'
                    ).removeAttr('disabled')
                    $(
                        '#controldiv' + con.ControlIdAction + ' select'
                    ).removeAttr('disabled')
                    $(
                        '#controldiv' + con.ControlIdAction + ' textarea'
                    ).removeAttr('disabled')
                    if ($('#age' + con.ControlIdAction).length) {
                        $('#age' + con.ControlIdAction).attr(
                            'readonly',
                            'readonly'
                        )
                    }
                }
            }
        }
    }
    //if (getnomAge < 18) {
    //    $($("#Group26_div .required").parents().siblings('.lbl_font')).append('<span class="errStar" style="color:red;">*</span>');
    //}
    //else {
    //    $('.errStar').addClass('hide')
    //}
}

function Calculate(query) {
    try {
        query = query.split('?')
        $(query).each(function (f) {
            try {
                query[f] =
                    $(query[f]).length == 1 &&
                    $('#' + query[f]).val() != undefined &&
                    $('#' + query[f]).val() != ''
                        ? $('#' + query[f]).val()
                        : query[f]
            } catch (ex1) {}
        })
        return math.eval(query.join(''))
    } catch (ex) {
        return ''
    }
}

//Proposal form controls binding section

function changeTheme(e) {
    if (e == 'Default') {
        $('.gradientCouple').remove()
        $('.blueGrey').remove()

        // Default Tab Design
        var tabHtml = ''
        if (pageArr.length != 0) {
            let groups = _.uniq(pageArr, function (i) {
                return i.StepGroupID
            })
            for (let j = 0; j < groups.length; j++) {
                let subTabs = _.filter(pageArr, function (i) {
                    return i.StepGroupID == groups[j].StepGroupID
                })
                if (subTabs.length > 0 && IsProposerSame == false) {
                    let innerHTML = `<ul class="d-none p-0 p-0-mbl pl-3 pt-3" style="display: flex;list-style: none;" data-groupid=${groups[j].StepGroupID}>`
                    for (let k = 0; k < subTabs.length; k++) {
                        innerHTML += `<li class="nav-item" style="flex: 0 0 auto;" data-stepid=${subTabs[k].StepID}>
                                <a class="disabled row m-0" data-toggle="tab"  role="tab" aria-selected="true" onclick="prevPageTab()">
                                     <div class="ml-2 align-self-center d-inline-block heading  fs-mb-14">${subTabs[k].Caption}</div>
                                </a>
                            </li>`
                    }
                    innerHTML += '</ul>'
                    $('#subTabs').append(innerHTML)
                }
                tabHtml += ` <li class="nav-item" style="flex: 0 0 auto;" data-groupid=${
                    groups[j].StepGroupID
                }>
                                <a class="disabled row m-0" data-toggle="tab"  role="tab" aria-selected="true" onclick="prevPageTab()">
                                    <span class="stepper-tab d-md-block d-none"></span><span class='count d-md-block d-none'>${
                                        j + 1
                                    }</span>
                                    <div class="ml-2 align-self-center d-inline-block heading  fs-mb-14">${
                                        groups[j].StepGroupName
                                    }</div>
                                </a>
                            </li>`
            }
        }
        tabHtml += '</ul>'

        $('#displayTab').empty()
        $('#displayTab').append(tabHtml)
    } else if (e == 'blueGrey') {
        link = document.createElement('link')
        link.href = '../ProposalForm/FormTheme/blueGrey.css'
        link.className = 'blueGrey'
        link.rel = 'stylesheet'
        document.getElementsByTagName('head')[0].appendChild(link)
        $('.Default').remove()
        $('.gradientCouple').remove()

        $('#displayTab').empty()

        $('#displayTab').attr('class', '')
        $('#displayTab').attr('class', 'col-lg-8 col-lg-offset-2')
        $('#sortable').attr('class', '')
        $('#sortable').attr('class', 'col-lg-8 col-lg-offset-2 tab-content')
        $('#displayTab').append(tabHtml)
        $('#displayTab').find('ul li:first').addClass('active')
        $('#controldiv' + pageArr[0].ControlId).addClass('active')
    } else if (e == 'gradientCouple') {
        link = document.createElement('link')
        link.href = '../ProposalForm/FormTheme/gradientCouple.css'
        link.className = 'gradientCouple'
        link.rel = 'stylesheet'
        document.getElementsByTagName('head')[0].appendChild(link)
        $('.Default').remove()
        $('.blueGrey').remove()

        // blueGrey Tab Design

        var tabHtml =
            '<ul class="nav nav-tabs process-model more-icon-preocess text-center" role="tablist">'
        if (pageArr.length != 0) {
            for (var i = 0; i < pageArr.length; i++) {
                tabHtml +=
                    '<li role="presentation" ><a href="#parentControlDiv' +
                    pageArr[i].Sequence +
                    '" aria-controls="discover" role="tab" data-toggle="tab"><b>' +
                    (i + 1) +
                    '</b><p>' +
                    pageArr[i].Caption +
                    '</p></a></li>'
            }
        }
        tabHtml += '</ul>'

        $('#displayTab').empty()
        $('#displayTab').attr('class', '')
        $('#displayTab').attr('class', 'col-lg-2 col-lg-offset-1')
        $('#sortable').attr('class', '')
        $('#sortable').attr('class', 'col-lg-8 tab-content')
        $('#displayTab').append(tabHtml)
        $('#displayTab').find('ul li:first').addClass('active')
        $('#parentControlDiv' + pageArr[0].Sequence).addClass('active')
    }
    retrieveJourney()
}

class ListValues {
    constructor(sequence, controlType, StepID) {
        this.ProductId = $('#hdnProductId').val()
        this.ControlId = 0
        this.Sequence = sequence
        this.StepID = StepID
        if (controlType == 'CheckBox') {
            this.list = [
                ['1', 'Yes', 1],
                ['0', 'No', 0],
            ]
        } else {
            this.list = [
                ['1', 'Yes', 1],
                ['0', 'No', 0],
            ]
        }
    }
}

function UpdateRadio(seq) {
    var str = ''
    $.each(Lists, function (index) {
        if (Lists[index].Sequence == seq) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt =
                    '<input  type="radio" name="radio' +
                    seq +
                    '" class="alignCheckbox"' +
                    seq +
                    '" ' +
                    (li[2] == 1 ? 'checked="checked"' : '') +
                    ' value="' +
                    li[0] +
                    '"/>'
                txt += '&nbsp;<span>' + li[1] + '</span><br/>'
                str += txt
            })
        }
    })
    $('.radioList' + seq).html(str)
}

function UpdateCheckbox(seq) {
    var str = ''
    $.each(Lists, function (index) {
        if (Lists[index].Sequence == seq) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt =
                    '<input class="checkGroup' +
                    seq +
                    '" type="checkbox" ' +
                    (li[2] == 1 ? 'checked="checked"' : '') +
                    ' value="' +
                    li[0] +
                    '"/>'
                txt += '&nbsp;<span>' + li[1] + '</span><br/>'
                str += txt
            })
        }
    })
    $('.checkList' + seq).html(str)
}

function UpdateDropdown(seq) {
    var str = ''
    $.each(Lists, function (index) {
        if (Lists[index].Sequence == seq) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt =
                    '<option ' +
                    (li[2] == 1 ? 'selected="selected"' : '') +
                    ' value="' +
                    li[0] +
                    '">' +
                    li[1] +
                    '</option><br/>'
                str += txt
            })
        }
    })
    $('.select' + seq).html(str)
}

function fileuploadDesign() {
    ;(function ($) {
        // Browser supports HTML5 multiple file?
        var multipleSupport = typeof $('<input/>')[0].multiple !== 'undefined',
            isIE = /msie/i.test(navigator.userAgent)

        $.fn.customFile = function () {
            return this.each(function () {
                var $file = $(this).addClass('custom-file-upload-hidden'), // the original file input
                    $wrap = $('<div class="file-upload-wrapper">'),
                    $input = $(
                        '<input type="text" class="file-upload-input form-control matFormCtrl" placeholder="Select File" />'
                    ),
                    // Button that will be used in non-IE browsers
                    $button = $(
                        '<button type="button" class="file-upload-button btn btn-primary">Select a File</button>'
                    ),
                    // Hack for IE
                    $label = $(
                        '<label class="file-upload-button" for="' +
                            $file[0].id +
                            '">Select a File</label>'
                    )

                // Hide by shifting to the left so we
                // can still trigger events
                $file.css({
                    position: 'absolute',
                    left: '-9999px',
                })

                $wrap
                    .insertAfter($file)
                    .append($file, $input, isIE ? $label : $button)

                // Prevent focus
                $file.attr('tabIndex', -1)
                $button.attr('tabIndex', -1)

                $button.click(function () {
                    $file.focus().click() // Open dialog
                })

                $file.change(function () {
                    var files = [],
                        fileArr,
                        filename

                    // If multiple is supported then extract
                    // all filenames from the file array
                    if (multipleSupport) {
                        fileArr = $file[0].files
                        for (var i = 0, len = fileArr.length; i < len; i++) {
                            files.push(fileArr[i].name)
                        }
                        filename = files.join(', ')

                        // If not supported then just take the value
                        // and remove the path to just show the filename
                    } else {
                        filename = $file.val().split('\\').pop()
                    }

                    $input
                        .val(filename) // Set the value
                        .attr('title', filename) // Show filename in title tootlip
                        .focus() // Regain focus
                })

                $input.on({
                    blur: function () {
                        $file.trigger('blur')
                    },
                    keydown: function (e) {
                        if (e.which === 13) {
                            // Enter
                            if (!isIE) {
                                $file.trigger('click')
                            }
                        } else if (e.which === 8 || e.which === 46) {
                            // Backspace & Del
                            // On some browsers the value is read-only
                            // with this trick we remove the old input and add
                            // a clean clone with all the original events attached
                            $file.replaceWith(($file = $file.clone(true)))
                            $file.trigger('change')
                            $input.val('')
                        } else if (e.which === 9) {
                            // TAB
                            return
                        } else {
                            // All other keys
                            return false
                        }
                    },
                })
            })
        }

        // Old browser fallback
        if (!multipleSupport) {
            $(document).on('change', 'input.customfile', function () {
                var $this = $(this),
                    // Create a unique ID so we
                    // can attach the label to the input
                    uniqId = 'customfile_' + new Date().getTime(),
                    $wrap = $this.parent(),
                    // Filter empty input
                    $inputs = $wrap
                        .siblings()
                        .find('.file-upload-input')
                        .filter(function () {
                            return !this.value
                        }),
                    $file = $(
                        '<input type="file" id="' +
                            uniqId +
                            '" name="' +
                            $this.attr('name') +
                            '"/>'
                    )

                // 1ms timeout so it runs after all other events
                // that modify the value have triggered
                setTimeout(function () {
                    // Add a new input
                    if ($this.val()) {
                        // Check for empty fields to prevent
                        // creating new inputs when changing files
                        if (!$inputs.length) {
                            $wrap.after($file)
                            $file.customFile()
                        }
                        // Remove and reorganize inputs
                    } else {
                        $inputs.parent().remove()
                        // Move the input so it's always last on the list
                        $wrap.appendTo($wrap.parent())
                        $wrap.find('input').focus()
                    }
                }, 1)
            })
        }
    })(jQuery)

    $('input[type=file]').customFile()
}

var Controls = []
var Lists = []
var subSectionArr = []
var pageArr = []

var fieldWidth
var subSectionPatentId
function DisplayControl(pf, newold, pageId) {
    var controlType = pf.ControlType
    var appendDiv = ''

    if (
        controlType != 'Page' &&
        controlType != 'Group' &&
        controlType != 'Repeater'
    ) {
        appendDiv = $('.stepDiv' + pf.StepID)
            .find('.' + pageId)
            .find('.group-row')
    } else {
        appendDiv = $('.stepDiv' + pf.StepID).find('.prop-content')
    }

    if (controlType != 'Page' && controlType != 'PageBreak') {
        if (pf.FieldSize == '1') {
            fieldWidth = 'col-lg-3 col-md-3 col-xs-12 item'
        } else if (pf.FieldSize == '2') {
            fieldWidth = 'col-lg-6 col-md-6 col-xs-12 item'
        } else if (pf.FieldSize == '3') {
            fieldWidth = 'col-lg-9 col-md-9 col-xs-12 item'
        } else if (pf.FieldSize == '4') {
            fieldWidth = 'col-lg-12 col-md-12 col-xs-12 item '
        } else if (pf.FieldSize == '5') {
            fieldWidth = 'col-lg-4 col-md-4 col-xs-12 item'
        } else if (pf.FieldSize == '6') {
            fieldWidth = 'col-lg-8 col-md-8 col-xs-12 item'
        }
    }

    if (controlType == 'Group') {
        fieldWidth += ' grid item'
    }

    if (controlType == 'Text') {
        var str = CreateTextbox(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'ControlText') {
        var str = CreateProductControlText(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'TextArea') {
        var str = CreateTextArea(pf)

        $(appendDiv).append(str)
    } else if (controlType == 'CheckBox') {
        if (newold == 1) {
            var list = new ListValues(pf.Sequence, controlType, pf.StepID)
            Lists.push(list)
        }

        var str = CreateCheckBox(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Radio') {
        if (newold == 1) {
            var list = new ListValues(pf.Sequence, controlType, pf.StepID)
            Lists.push(list)
        }
        var str = CreateRadio(pf)

        $(appendDiv).append(str)
    } else if (controlType == 'Dropdown') {
        if (newold == 1) {
            var list = new ListValues(pf.Sequence, controlType, pf.StepID)
            Lists.push(list)
        }
        var str = CreateDropdown(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'FileUpload') {
        var str = CreateFileupload(pf)
        //$("." + pageId).append(str);

        $(appendDiv).append(str)
        var fileSeq = pf.Sequence
        setTimeout(function () {
            var filesUploader = $('#files_' + fileSeq).fileUploader(
                filesToUpload,
                'files_' + fileSeq
            )
        }, 200)
    } else if (controlType == 'Date') {
        var str = CreateDate(pf)

        $(appendDiv).append(str)

        $('#' + pf.ControlId).datepicker({
            autoclose: true,
            orientation: 'bottom',
            forceParse: false,
            todayHighlight: true,
        })

        // $('#' + pf.ControlId).datetimepicker({
        //     format: 'DD-MM-YYYY',
        //     icons: {
        //         time: "fas fa-clock-o",
        //         date: "fas fa-calendar",
        //         up: "fas fa-arrow-up",
        //         down: "fas fa-arrow-down"
        //     }
        // });
    } else if (controlType == 'DOB') {
        var str = CreateDOB(pf)
        $(appendDiv).append(str)
        {
            //let rangeDates = getCalenderVal(pf);
            $('#' + pf.ControlId).on('dp.change', function (e) {
                $('#age' + pf.ControlId).val(_calculateAge(e.date._d))
                QueryControlChange($('#' + pf.ControlId))
            })

            // calender icon click
            $('#' + pf.ControlId)
                .siblings('#basic-addon1')
                .on('click', function () {
                    this.parentNode.childNodes[1].focus()
                    this.parentNode.childNodes[1].click()
                })

            var Value = $('#' + pf.ControlId).attr('value')
            if (Value != undefined) {
                $('#' + pf.ControlId).val(Value)
                $('#age' + pf.ControlId).val(calculateAge(Value))
                //$('#' + pf.ControlId).trigger('change');
            }

            //$('#' + pf.ControlId).trigger('change');
        }
    } else if (controlType == 'H1') {
        var str = CreateH1(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'H2') {
        var str = CreateH2(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'H3') {
        var str = CreateH3(pf)

        $(appendDiv).append(str)
    } else if (controlType == 'Label') {
        var str = CreateLabel(pf)

        $(appendDiv).append(str)
    } else if (controlType == 'PageBreak') {
        var str = CreatePageBreak(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Divide') {
        var str = CreateLine(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Email') {
        var str = CreateEmail(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Number') {
        var str = CreateNumber(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Group') {
        var str = CreateGroup(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Repeater') {
        var str = CreateRepeater(pf)
        $(appendDiv).append(str)

        if ($('#RepeaterTable' + pf.ControlId).find('tbody tr').length > 0) {
            $('#RepeaterTable' + pf.ControlId).show()
        } else {
            $('#RepeaterTable' + pf.ControlId).hide()
        }
    } else if (controlType == 'Section') {
        var str = CreateSection(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'SubSection') {
        var subs = $.grep(Controls, function (f) {
            return f.ParentId == pf.ParentId
        })
        var str = CreateSubSection(pf, subs.length)
        $(appendDiv).append(str)
    } else if (controlType == 'Page') {
        var subs = $.grep(Controls, function (f) {
            return f.ControlType == 'Page'
        })
        var str = CreatePage(pf, subs.length)
        $('#sortable').append(str)
        pageArr.push(pf)
    } else if (controlType == 'Space') {
        var str = CreateSpace(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'ProductControl') {
        var str = createProductControl(pf)
        $(appendDiv).append(str)
    } else if (controlType == 'Time') {
        var str = CreateTextbox(pf)
        $(appendDiv).append(str)
        $('#' + pf.ControlId).datetimepicker({
            /*debug:true,*/
            format: 'LT',
        })
    }
}

$('input[type=radio][name=allowMultiple]').change(function () {
    if (this.value == '1') {
        $('#minLengthDiv,#maxLengthDiv').removeClass('hide')
        $('.listDropDown').chosen('destroy')
        $('.listDropDown').val('').trigger('chosen:updated')
        $('.listDropDown').attr('multiple', 'multiple')
        $('.listDropDown').chosen()
    } else {
        $('#minLengthDiv,#maxLengthDiv').addClass('hide')
        $('.listDropDown').chosen('destroy')
        $('.listDropDown').val('').trigger('chosen:updated')
        $('.listDropDown').removeAttr('multiple', 'multiple')
        $('.listDropDown').chosen()
    }
})

function FetchSavedInfo(ControlId) {
    var Data = $.grep(SavedInfo, function (f) {
        return f.PControlId == ControlId
    })
    return Data[0]
}

function sortcontroldata(pfid) {
    var selectList = $('#' + pfid + ' option')
    selectList.sort(function (a, b) {
        a = a.value
        b = b.value
        return a - b
    })
    $('#' + pfid).html(selectList)
    $('#' + pfid + ' option:first').attr('selected', 'selected')
}

function CreateTextbox(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        ' ' +
        (pf.VisibleCondition == 0 ? 'hide' : 'show') +
        ' form-control-dynamic" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="input-label  uppercase ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '" style = "text-transform:capitalize"> \
    ' +
        pf.Caption +
        '' +
        span +
        '\
            </div > \
    <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '">\
    ' +
        pf.MainDescription +
        '\
            </div>\
    <div class="col-lg-12 col-xs-12 p-0 Placeholder' +
        pf.Sequence +
        '">\
                <input type="text" class="form-control  input-element matFormCtrl  ' +
        pf.Keyword +
        ' ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" \
                    id="' +
        pf.ControlId +
        '" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        ' value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null || pf.DefaultValue == 'null'
              ? ''
              : pf.DefaultValue) +
        '" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Text" \
                    onchange="ValidateTextBox(\'' +
        pf.ControlId +
        "','" +
        pf.MinValueMessage +
        "','" +
        pf.RegexFailedMessage +
        '\')" pattern="' +
        pf.RegEx +
        '"\
                    placeholder="' +
        pf.PlaceHolder +
        '"  onfocus="Javascript:clearValidation(\'' +
        pf.ControlId +
        '\');"  onblur="Javascript:clearValidation(\'' +
        pf.ControlId +
        "'); " +
        ("Javascript:ValidateTextBox('" +
            pf.ControlId +
            "','" +
            pf.MinValueMessage +
            "','" +
            pf.RegexFailedMessage +
            "')") +
        ' "   minlength=' +
        pf.MinLength +
        (pf.MaxLength == 0 ? '' : ' maxlength=' + pf.MaxLength) +
        ' name=' +
        pf.Keyword +
        ' />\
                <div class="ReqMessageDiv m-t-05rem error-msg fs-13 pt-1 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError hide" id="Error' +
        pf.ControlId +
        '"></div> \
            </div>\
    <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '">\
    ' +
        pf.InputInstructions +
        '\
            </div>\
    </div > '
    if (pf.ControlId.includes('SharePercentage')) {
        str += `<input type="hidden" id="total_${pf.ControlId}" value="0">`
    }

    return str
}

function CreateProductControlText(pf) {
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        ' ' +
        (pf.VisibleCondition == 0 ? 'hide' : 'show') +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 noPadding">\
            <div class="col-lg-12 col-xs-12 boxHeader uppercase ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '" style="text-transform:capitalize"> \
                ' +
        pf.Caption +
        '\
            </div> \
            <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '">\
                ' +
        pf.MainDescription +
        '\
            </div>\
            <div class="col-lg-12 col-xs-12 noPadding Placeholder' +
        pf.Sequence +
        '">\
                <input type="text" class="form-control matFormCtrl ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" \
                    id="' +
        pf.ControlId +
        '" value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null
              ? ''
              : pf.DefaultValue) +
        '" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Text" \
                    onchange="ValidateTextBox(\'' +
        pf.ControlId +
        '\')" pattern="' +
        pf.RegEx +
        '" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        '\
                    placeholder="' +
        pf.PlaceHolder +
        '" onkeypress="SpanceNotAllowedFirst(this);" minlength=' +
        pf.MinLength +
        (pf.MaxLength == 0 ? '' : ' maxlength=' + pf.MaxLength) +
        ' />\
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
            </div>\
            <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '">\
                ' +
        pf.InputInstructions +
        '\
            </div>\
        </div >\
    </div>'

    return str
}

function SpanceNotAllowedFirst(e) {
    if (e.which === 32 && !this.value.length) e.preventDefault()
}

const CreateTextArea = (pf) => {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        ' ' +
        (pf.VisibleCondition == 0 ? 'hide' : 'show') +
        ' form-control-dynamic" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class="input-label  ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                ' +
        pf.Caption +
        '' +
        span +
        '\
            </div> \
            <div class="boxDesc primary-text MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
            <div class="Placeholder' +
        pf.Sequence +
        '"> \
                <textarea rows="2" style="height: auto !important;"  ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        '    onchange="ValidateTextBox(\'' +
        pf.ControlId +
        "','" +
        pf.MinValueMessage +
        "','" +
        pf.RegexFailedMessage +
        '\')" pattern="' +
        pf.RegEx +
        '"\
       onfocus="Javascript:clearValidation(\'' +
        pf.ControlId +
        '\');"  name = ' +
        pf.Keyword +
        ' class="form-control  input-element matFormCtrl  ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" id="' +
        pf.ControlId +
        '" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="TextArea" class="form-control matFormCtrl" placeholder="' +
        pf.PlaceHolder +
        '" minlength=' +
        pf.MinLength +
        (pf.MaxLength == 0 ? '' : ' maxlength=' + pf.MaxLength) +
        ' >' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null
              ? ''
              : pf.DefaultValue) +
        '</textarea >\
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
            </div> \
            <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                ' +
        pf.InputInstructions +
        '\
            </div> \
    </div>'
    return str
}

function CreateRadio(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        ' ' +
        (pf.VisibleCondition == 0 ? 'hide' : 'show') +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="noPadding ' +
        (pf.CaptionClass == 'ParentQuestion' ? 'ml-4' : '') +
        '">\
            <div class="input-label text-justify ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                ' +
        pf.Caption +
        '' +
        span +
        '\
            </div> \
            <div class="col-lg-12 col-xs-12 boxDesc MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
            <div class="pl-3 ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        ' radioList' +
        pf.Sequence +
        ' radioButton" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Radio" id="' +
        pf.ControlId +
        '">\
            <div class="row mt-3">\
           <div class="col-12 form-control-dynamic m-0 form-control-mob p-0" >\
            <div class="row form-group">\
                <div class="col-6 col-lg-6 p-0">\
                    <div class="radio-input input-group"  id="' +
        pf.ControlId +
        '">'
    $.each(Lists, function (index) {
        if (
            Lists[index].ControlId == pf.ControlId &&
            Lists[index].StepID == pf.StepID
        ) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt =
                    '<div class="col-lg-3 col-6"><input  type="radio" id="radio' +
                    pf.ControlId +
                    li[0] +
                    '" name="radio' +
                    pf.ControlId +
                    '" class="Tobacco alignCheckbox ' +
                    pf.Sequence +
                    '" ' +
                    (Value != undefined
                        ? Value.PValue == li[0]
                            ? 'checked="checked"'
                            : ''
                        : pf.DefaultValue != null
                          ? pf.DefaultValue == li[0]
                              ? 'checked=checked'
                              : ''
                          : li[2] == 1
                            ? 'checked =checked'
                            : '') +
                    ' ' +
                    (pf.EnableCondition == 0 ? ' disabled ' : '') +
                    ' value="' +
                    li[0] +
                    '"/>'
                txt += `<label for="radio${pf.ControlId}${
                    li[0]
                }" class="text-center"  style="${
                    pf.EnableCondition == 0 ? ' cursor: not-allowed ' : ''
                }"><span class="p-0">${li[1]}</span></label></div>`
                str += txt
            })
        }
    })
    str +=
        '</div></div></div></div></div></div> \
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                    ' +
        pf.InputInstructions +
        '\
                </div> \
        </div>\
    </div>'
    return str
}

function CreateGenderRadio(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)

    var str =
        '<div class="col-lg-4 col-md-4 col-xs-12 item" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="noPadding ' +
        (pf.CaptionClass == 'ParentQuestion' ? 'ml-4' : '') +
        '">\
            <div class="input-label text-justify ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                ' +
        pf.Caption +
        '' +
        span +
        '\
            </div> \
            <div class="col-lg-12 col-xs-12 boxDesc MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
            <div class="pl-3 ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        ' radioList' +
        pf.Sequence +
        ' radioButton" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Radio" id="' +
        pf.ControlId +
        '">\
            <div class="row ">\
           <div class="col-12 form-control-dynamic m-0 form-control-mob p-0" >\
            <div class="row form-group mb-0">\
                <div class="col-12 p-0">\
                    <div class="radio-input input-group"  id="' +
        pf.ControlId +
        '">'
    $.each(Lists, function (index) {
        if (
            Lists[index].ControlId == pf.ControlId &&
            Lists[index].StepID == pf.StepID
        ) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt = `<div class="col-lg-5 col-5"><input  type="radio" id="radio${
                    pf.Sequence
                }${li[0]}" name="radio${
                    pf.Sequence
                }" class="Tobacco alignCheckbox ${pf.Sequence}" ${
                    Value != undefined
                        ? Value.PValue == li[0]
                            ? 'checked=checked'
                            : ''
                        : pf.DefaultValue != null
                          ? pf.DefaultValue == li[0]
                              ? 'checked=checked'
                              : ''
                          : li[2] == 1
                            ? 'checked =checked'
                            : ''
                }
    ${pf.EnableCondition == 0 ? ' disabled ' : ''} value="${li[0]}" />`
                txt += `<label for="radio${pf.Sequence}${
                    li[0]
                }" class="text-center " style="${
                    pf.EnableCondition == 0 ? ' cursor: not-allowed ' : ''
                }"><img src="/Content/images/${li[1]
                    .toLowerCase()
                    .split(' ')
                    .join(
                        ''
                    )}-ic.png" class="mr-1" style="width: 20px; padding-left: 3px; height: 20px;"><span class="p-0 pl-2">${
                    li[1]
                }</span></label></div>`
                str += txt
            })
        }
    })
    str +=
        '</div></div></div></div></div></div> \
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                    ' +
        pf.InputInstructions +
        '\
                </div> \
        </div>\
    </div>'
    return str
}

function CreateDropdown(pf) {
    var str = ''
    if (pf.ControlId === 'DrdGender' || pf.ControlId === 'DrdPHGender') {
        str = CreateGenderRadio(pf)
    } else {
        var span = ''
        if (pf.RequiredFieldCondition == 1)
            span = '<span style="color:red">*</span>'
        var Value = FetchSavedInfo(pf.ControlId)

        var selectedval =
            Value != undefined
                ? Value.PValue
                : pf.DefaultValue == null
                  ? ''
                  : pf.DefaultValue

        str =
            '<div class="' +
            fieldWidth +
            ' ' +
            (pf.VisibleCondition == 0 ? 'hide' : 'show') +
            ' form-control-dynamic" id="controldiv' +
            pf.ControlId +
            '"> \
                    <div class="input-label  uppercase  ' +
            pf.CaptionClass +
            ' ' +
            (pf.ShowCaption == 1 ? 'show' : 'hide') +
            ' noPadding Caption' +
            pf.Sequence +
            '" style="text-transform:capitalize">\
                        ' +
            pf.Caption +
            '' +
            span +
            '\
                        </div> \
                    <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
            pf.Sequence +
            '"> \
                        ' +
            pf.MainDescription +
            '\
                    </div> \
                    <div class="noPadding Placeholder' +
            pf.Sequence +
            '"> \
                        <select class="form-control  ' +
            (pf.EnableCondition == 0 ? ' disabled ' : '') +
            ' input-element matFormCtrl ' +
            (pf.RequiredFieldCondition == 1 ? 'required' : '') +
            ' ' +
            pf.Keyword +
            ' listDropDown select' +
            pf.Sequence +
            '" data-idenid="' +
            pf.Id +
            '" data-fieldid="' +
            pf.FkProposalFieldID +
            '"  data-caption="' +
            pf.Caption +
            '" controlType="Dropdown" data-caption="' +
            pf.Caption +
            '" data-placeholder="' +
            pf.PlaceHolder +
            '" id="' +
            pf.ControlId +
            '" onfocus="Javascript:clearValidation(\'' +
            pf.ControlId +
            '\');" onblur="Javascript:clearValidation(\'' +
            pf.ControlId +
            '\')">'

        var defaultvalue = '<option value="-1">Select</option><br/>'
        str += defaultvalue
        let optionList = []

        $.each(
            _.filter(Lists, function (x) {
                return x.ControlId == pf.ControlId
            }).map((a) => a.list),
            function () {
                $.each(this, function () {
                    optionList.push(this)
                })
            }
        )

        if (optionList.length > 0) {
            optionList = _.sortBy(optionList, function (x) {
                return x[0]
            })
            if (
                _.reduce(
                    optionList,
                    function (x, num) {
                        return x + num[3]
                    },
                    0
                ) > 0
            ) {
                optionList = _.sortBy(optionList, function (x) {
                    return x[3]
                })
            }

            $.each(optionList, function (idx) {
                var li = optionList[idx]
                var txt =
                    '<option ' +
                    (selectedval != ''
                        ? selectedval == li[0]
                            ? 'selected="selected"'
                            : ''
                        : li[2] == 1
                          ? 'selected="selected"'
                          : '') +
                    ' value="' +
                    li[0] +
                    '">' +
                    li[1] +
                    '</option><br/>'
                str += txt
            })
        }

        str +=
            '</select> \
                </div> \
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
            pf.ControlId +
            '">' +
            pf.RequiredMessage +
            '</div> \
                <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
            pf.Sequence +
            '"> \
                    ' +
            pf.InputInstructions +
            '\
                </div> \
    </div>'
    }
    return str
}

function CreateCheckBox(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        ' ' +
        (pf.VisibleCondition == 0 ? 'hide' : 'show') +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 noPadding">\
                <div class="col-lg-12 col-xs-12 boxHeader uppercase ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '" style="text-transform:capitalize"> \
                    ' +
        pf.Caption +
        '' +
        span +
        '\
                </div>\
                <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '"> \
                    ' +
        pf.MainDescription +
        '\
                </div> \
                <div class="col-lg-12 col-xs-12 p-1 ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        ' checkList' +
        pf.Sequence +
        '" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="CheckBox" id="' +
        pf.ControlId +
        '"  minlength=' +
        pf.MinLength +
        (pf.MaxLength == 0 ? '' : ' maxlength=' + pf.MaxLength) +
        '>'

    $.each(Lists, function (index) {
        if (Lists[index].ControlId == pf.ControlId) {
            $.each(Lists[index].list, function (idx) {
                var li = Lists[index].list[idx]
                var txt = ''
                if (
                    Value != undefined &&
                    Value.PValue.split(',').indexOf(li[0]) != -1
                )
                    txt =
                        '<div class="col-lg-6 col-xs-6 noPadding fl_1"><input style="vertical-align: sub;margin-right: 5px;" id="checkbox' +
                        pf.ControlId +
                        '" onchange="ValidateCheckBox(\'' +
                        pf.ControlId +
                        '\')" class="checkGroup' +
                        pf.Sequence +
                        '" type="checkbox"  value="' +
                        li[0] +
                        '"/>'
                else
                    txt =
                        '<div class="col-lg-6 col-xs-6 noPadding fl_1"><input style="vertical-align: sub;margin-right: 5px;" id="checkbox' +
                        pf.ControlId +
                        '" onchange="ValidateCheckBox(\'' +
                        pf.ControlId +
                        '\')" class="checkGroup' +
                        pf.Sequence +
                        '" type="checkbox" ' +
                        (li[2] == 1 && Value == undefined
                            ? 'checked="checked"'
                            : '') +
                        ' value="' +
                        li[0] +
                        '"/>'
                txt += li[1] + '</div>'
                str += txt
            })
        }
    })

    // str += '<input type="checkbox" name="checkbox" class="alignCheckbox" />&nbsp;<span>CheckBox</span> \
    str +=
        '</div> \
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
                <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                    ' +
        pf.InputInstructions +
        '\
                </div> \
        </div>\
    </div>'

    return str
}

function CreateFileupload(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 noPadding noPd">\
            <div style="display:none" class="sequenceDiv">' +
        pf.Sequence +
        '</div> \
                <div class="input-label  uppercase NULL show noPadding primary-text ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '" style="text-transform:capitalize"> \
                    ' +
        pf.Caption +
        '\
                </div>\
                <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '"> \
                   ' +
        pf.MainDescription +
        '\
                </div> \
                <div class="col-lg-12 col-xs-12 noPadding noPd Placeholder' +
        pf.Sequence +
        '"> \
                    <form id="fileupload" action="#" method="POST" enctype="multipart/form-data">\
                        <div class="files custom_file_upload" id="files_' +
        pf.Sequence +
        '">\
                            <input type="text" class="file fileUpload" placeholder="' +
        pf.PlaceHolder +
        '" name="file_info" onclick="openFile(this,' +
        pf.Sequence +
        ')">\
                            <div class="file_upload uploadTxt">\
		                        <input type="file" class=" matFormCtrl fileTxtFld" id="fileInput_' +
        pf.Sequence +
        '"/> \
	                        </div>\
                            <ul class="fileList" style="list-style: none;padding: 0;"></ul>\
                        </div>\
                    </form>\
                </div> \
                <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                    ' +
        pf.InputInstructions +
        '\
                </div> \
        </div>\
     </div>'

    return str
}

function CreateDate(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class="">\
                <div class="input-label  uppercase NULL show noPadding primary-text ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                    ' +
        pf.Caption +
        '' +
        span +
        '\
                </div> \
                <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '"> \
                    ' +
        pf.MainDescription +
        '\
                </div> \
                <div class="col-lg-12 col-xs-12 noPadding primary-text  noPd relative Placeholder' +
        pf.Sequence +
        '"> \
                    <div class="form-group formGrp"> \
        <div class="input-group date inptGrp">\
        <input type="tel" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        ' class="form-control input-element  rounded-right rounded-bottom   formCtrl matFormCtrl ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" maxlength="10" data-date-format="dd/mm/yyyy"  placeholder ="' +
        pf.PlaceHolder +
        '"  data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Date" id="' +
        pf.ControlId +
        '" name="dob-field" data-date-end="31/12/2099" value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null
              ? ''
              : pf.DefaultValue) +
        '""  >\
       <div class="input-group-append mr-2 cursor-pointer date-field-append"  style="right: 0px;"   id="basic-addon1">\
        <span class="border-0 input-group-text reset-bg rounded-right" > <i class="fa fa-calendar" aria-hidden="true"></i></span >\
                            </div >\
    </div>\
        <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
        <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
                    </div> \
                </div> \
                <div class="col-lg-12 col-xs-12 primary-text  boxIns InputInstructions' +
        pf.Sequence +
        '"> \
                    ' +
        pf.InputInstructions +
        '\
                </div>\
            </div>\
        </div>'

    return str
}
function dateFormatter(inputDate) {
    var date = new Date(inputDate)
    if (!isNaN(date.getTime())) {
        var day = date.getDate().toString()
        var month = date.toLocaleString('en-us', { month: 'short' })

        return (
            (day[1] ? day : '0' + day[0]) +
            ' ' +
            month +
            ' ' +
            date.getFullYear()
        )
    }
}

var CreateDOB = (pf) => {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)

    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class=" noPadding">\
                    <div class="input-label  ' +
        pf.CaptionClass +
        ' ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                        ' +
        pf.Caption +
        '' +
        span +
        '\
                    </div>\
                    <div class=" boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '"> \
                        ' +
        pf.MainDescription +
        '\
                    </div> \
                    <div class="row noPadding primary-text  Placeholder' +
        pf.Sequence +
        '"> \
                        <div class="col-lg-9 col-9 p-0 pl-3 "> \
                            <div class="form-group row col-12 px-0 ml-0"> \
                                <div class="input-group date" > \
                                    <input type="tel" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        'name="dob-field" data-label-prefix="age" maxlength="10"   data-date-format="dd/mm/yyyy" class="from-CreateDOB  rounded-right rounded-bottom  form-control  input-element matFormCtrl ' +
        pf.Keyword +
        ' ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" data-idenid="' +
        pf.Id +
        '" data-fieldid="' +
        pf.FkProposalFieldID +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="DOB" id="' +
        pf.ControlId +
        '" placeholder ="' +
        pf.PlaceHolder +
        '" onfocus="Javascript:clearValidation(\'' +
        pf.ControlId +
        '\');"  onblur="Javascript:clearValidation(\'' +
        pf.ControlId +
        "'); " +
        (pf.RequiredFieldCondition == 1
            ? "Javascript : ValidateTextBox( '" +
              pf.ControlId +
              "','" +
              pf.MinValueMessage +
              "','" +
              pf.RegexFailedMessage +
              "')"
            : '') +
        ' " value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null || pf.DefaultValue == ''
              ? ''
              : dateFormatter(pf.DefaultValue)) +
        '"/> \
                               <div class="input-group-append mr-2 cursor-pointer date-field-append"  style="right: 0px;"   id="basic-addon1">\
        <span class="border-0 input-group-text reset-bg rounded-right" > <i class="fa fa-calendar" aria-hidden="true"></i></span >\
                            </div >\
    </div >\
                            <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                            </div> \
                        </div> \
                        <div class="col-lg-3 col-3 "> \
                            <input type="text" readonly="readonly" class="form-control  input-element plan-footer matFormCtrl text-center noBorder b-r-5px" id="age' +
        pf.ControlId +
        '" value="' +
        getPickerAge(pf) +
        '" /> \
                        </div> \
                    </div> \
                    <div class="col-lg-12 col-xs-12 boxIns primary-text  InputInstructions' +
        pf.Sequence +
        '"> \
                        ' +
        pf.InputInstructions +
        '\
                    </div> \
            </div>\
        </div>'
    return str
}

var CreateH1 = (pf) => {
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class="card-head text-capitalize primary-text  ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        '  Caption' +
        pf.Sequence +
        ' f-14" > \
                ' +
        pf.Caption.toLowerCase() +
        '\
                </div> \
            <div class="col-lg-12 col-xs-12 primary-text  boxDesc MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
    </div>'
    return str
}
var CreateH2 = (pf) => {
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class="card-head text-capitalize primary-text ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        ' f-14" > \
                ' +
        pf.Caption.toLowerCase() +
        '\
            </div>\
            <div class="col-lg-12 col-xs-12 primary-text  boxDesc MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
    </div>'
    return str
}
var CreateH3 = (pf) => {
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
            <div class=" card-head text-capitalize primary-text ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        ' f-14" > \
                ' +
        pf.Caption.toLowerCase() +
        '\
                </div> \
            <div class="col-lg-12 col-xs-12 primary-text  boxDesc MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
     </div>'
    return str
}
function CreateLabel(pf) {
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 p-0 ">\
            <div class="col-lg-12 col-xs-12 boxHeader input-label uppercase ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' p-0 Caption' +
        pf.Sequence +
        ' f-14" > \
                ' +
        pf.Caption +
        '\
                </div> \
            <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '"> \
                ' +
        pf.MainDescription +
        '\
            </div> \
        </div>\
     </div>'

    return str
}

function CreateLine(pf) {
    var str =
        '<div class="col-lg-12 col-xs-12" id="controldiv' +
        pf.ControlId +
        '" onclick="highLightDiv(this)"> \
                   <div class="col-lg-12 col-xs-12 noPadding Caption' +
        pf.Sequence +
        ' dividerLine"></div>\
               </div>'

    return str
}

function CreateNumber(pf) {
    var span = ''
    var weight = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    if (pf.ControlId == 'TxtWeight') {
        weight = "onKeyPress='if(this.value.length == 3) return false;'"
    }
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 noPadding">\
           <div class="col-lg-12 col-xs-12 boxHeader ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                ' +
        pf.Caption +
        '' +
        span +
        '\
            </div> \
            <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '">\
                ' +
        pf.MainDescription +
        '\
            </div>\
            <div class="col-lg-12 col-xs-12 noPadding Placeholder' +
        pf.Sequence +
        '">\
                <input type="number" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        ' class="form-control matFormCtrl ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '"  data-caption="' +
        pf.Caption +
        '" controlType="Number" \
                        onchange="ValidateNumber(\'' +
        pf.ControlId +
        "','" +
        pf.MinValueMessage +
        '\')" value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null
              ? ''
              : pf.DefaultValue) +
        '" name="' +
        pf.Keyword +
        '" \
                        id="' +
        pf.ControlId +
        '" placeholder="' +
        pf.PlaceHolder +
        '"  minvalue=' +
        pf.MinValue +
        ' maxvalue="' +
        pf.MaxValue +
        '"' +
        weight +
        ' />\
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
            </div>\
            <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '">\
                ' +
        pf.InputInstructions +
        '\
            </div>\
        </div>\
    </div>'

    return str
}

function CreateEmail(pf) {
    var span = ''
    if (pf.RequiredFieldCondition == 1)
        span = '<span style="color:red">*</span>'
    var Value = FetchSavedInfo(pf.ControlId)
    var str =
        '<div class="' +
        fieldWidth +
        '" id="controldiv' +
        pf.ControlId +
        '"> \
        <div class="col-lg-12 col-xs-12 noPadding">\
            <div class="col-lg-12 col-xs-12 boxHeader uppercase ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '"> \
                ' +
        pf.Caption +
        '' +
        span +
        '\
            </div> \
            <div class="col-lg-12 col-xs-12 boxDesc primary-text  MainDescription' +
        pf.Sequence +
        '">\
                ' +
        pf.MainDescription +
        '\
            </div>\
            <div class="col-lg-12 col-xs-12 noPadding Placeholder' +
        pf.Sequence +
        '">\
                <input type="email" ' +
        (pf.EnableCondition == 0 ? ' disabled ' : '') +
        ' class="form-control matFormCtrl ' +
        (pf.RequiredFieldCondition == 1 ? 'required' : '') +
        '" value="' +
        (Value != undefined
            ? Value.PValue
            : pf.DefaultValue == null
              ? ''
              : pf.DefaultValue) +
        '" \
                             data-caption="' +
        pf.Caption +
        '" controlType="Email" onchange="ValidateEmail(\'' +
        pf.ControlId +
        '\')" id="' +
        pf.ControlId +
        '" placeholder="' +
        pf.PlaceHolder +
        '"  minlength=' +
        pf.MinLength +
        (pf.MaxLength == 0 ? '' : ' maxlength=' + pf.MaxLength) +
        ' />\
                <div class="ReqMessageDiv fl_1 m-t-05rem error-msg fs-13 hide" id="Req' +
        pf.ControlId +
        '">' +
        pf.RequiredMessage +
        '</div> \
                <div class="ValidationError error-msg fs-13 hide" id="Error' +
        pf.ControlId +
        '"></div> \
            </div>\
            <div class="col-lg-12 col-xs-12 boxIns InputInstructions' +
        pf.Sequence +
        '">\
                ' +
        pf.InputInstructions +
        '\
            </div>\
        </div>\
    </div>'

    return str
}

var CreateGroup = (pf) => {
    var GroupHideCheck = controls.filter(
        (p) => p.ParentId == pf.ControlId && p.VisibleCondition == 1
    )
    var AddClass = GroupHideCheck.length == 0 ? 'hide' : 'show'
    var str = ''
    {
        str +=
            ' <div id="' +
            pf.ControlId +
            '" class=" card prop-card ' +
            ' ' +
            (pf.VisibleCondition == 0 ? 'hide' : '' + AddClass + '') +
            '">'
        str += ` <div class="card-header px-3 px-md-3" id="controldiv${pf.ControlId}">
            <div class="mb-0" data-toggle="" data-target="#${pf.ControlId}_div" aria-expanded="false" aria-controls="${pf.ControlId}_div" role="button">
                <div class="row m-0 cardBrd">
                    <div class="col-lg-10 col-11 p-0">
                        <div class="card-head text-capitalize primary-text">
                            ${pf.Caption}
                                                                </div>
                    </div>

                    <div class="col-lg-1 col-1 align-self-center icon-arrow ">
                        <i class="fa fa-angle-up right arrup" style="font-size:20px"></i>
                        <i class="fa fa-angle-down right arrdown" style="font-size:20px"></i>
                    </div>
                </div>
            </div>
        </div>

        <div id="${pf.ControlId}_div"  aria-labelledby="${pf.ControlId}" data-parent="#accordion${pf.StepID}">
            <div class="card-body  px-3 binddiv${pf.ControlId}">
                <div class="row group-row align-self-end" >

                </div>
            </div>
            </div>`
    }
    return str
}

const CreateRepeater = (pf) => {
    var Value = FetchSavedInfo(pf.ControlId)
    var ctrls = $.grep(controls, function (i) {
        return i.ParentId == pf.ControlId
    })
    var savedcnt = 0
    var str1 = ''
    str1 +=
        "<table style='width:100%' class='table table-border customTbl' id='RepeaterTable" +
        pf.ControlId +
        "' data-idenid='" +
        pf.Id +
        "' data-fieldid='" +
        pf.FkProposalFieldID +
        "' data-caption='" +
        pf.Caption +
        "'><thead><tr>"
    $.each(ctrls, function () {
        if (this.VisibleCondition == 1) {
            str1 += "<th class='input-label'>" + this.Caption + '</th>'
        }
    })
    var repeatorBody = ''
    if (Value != undefined) {
        var repeaterExistCtn
        var savedRepeator = JSON.parse(Value.PValue)
        savedcnt = savedRepeator.length
        $.each(savedRepeator, function (j, dataFirst) {
            let Keys = Object.keys(savedRepeator[j])
            repeaterExistCtn = j + 1
            repeatorBody += "<tr id='TR_" + pf.Sequence + '_' + [j + 1] + "'>"
            $.each(Keys, function (k, e) {
                let key = Keys[k]
                const { fieldType, value, displayValue } = savedRepeator[j][key]

                if (fieldType == 'Dropdown' || fieldType == 'DOB')
                    repeatorBody +=
                        "<td id='" +
                        key +
                        "' data-field-type='" +
                        fieldType +
                        "' data-value='" +
                        (fieldType == 'DOB'
                            ? calculateAge(value)
                            : value == null
                              ? ''
                              : value) +
                        "'>" +
                        displayValue +
                        '</td>'
                else
                    repeatorBody +=
                        "<td id='" +
                        key +
                        "' data-field-type='" +
                        fieldType +
                        "'>" +
                        value +
                        '</td>'
            })

            repeatorBody +=
                "<td><div class='d-flex'><i class='far fa-edit cursor-pointer' id='EditRepeater' onclick='EditRepeater(\"" +
                pf.Sequence +
                '","' +
                [j + 1] +
                '","' +
                pf.ControlId +
                "\")' value='Edit'></i>&nbsp;&nbsp;|&nbsp;&nbsp;\
                    <i class='far fa-trash-alt cursor-pointer' onclick='DeleteRepeater(\"" +
                pf.Sequence +
                '","' +
                [j + 1] +
                "\")' value='Delete'></i></div></td></tr>"
        })
    }
    str1 +=
        "<th class='input-label' style='width:10%;'>Action</th></tr><tbody>" +
        repeatorBody +
        '</tbody></table>'
    // Hide Group If All Controls Inside Group Are Hidden
    var GroupHideCheck = controls.filter(
        (p) => p.ParentId == pf.ControlId && p.VisibleCondition == 1
    )
    var AddClass = GroupHideCheck.length == 0 ? 'hide' : 'show'
    var str = ` <div id="${pf.ControlId}" class="card prop-card ${AddClass}">
        <div class="card-header">
            <div class="mb-0" data-toggle="" data-target="#${pf.ControlId}" aria-expanded="false" aria-controls="${pf.ControlId}" role="button">
                <div class="row m-0 cardBrd">
                    <div class="col-lg-10 col-8 p-0">
                        <div class="card-head primary-text">
                           ${pf.Caption}
                                                                </div>
                    </div>
                    <div class="col-lg-1 col-2 align-self-center icon-arrow">
                        <i class="fa fa-angle-up right arrup" style="font-size:20px"></i>
                        <i class="fa fa-angle-down right arrdown" style="font-size:20px"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="card-body" aria-labelledby="${pf.ControlId}" data-parent="#accordion${pf.StepID}">

        <div class="col-lg-12 col-xs-12 p-0 noPadding parentControlDivS" id="parentControlDiv${pf.ControlId}" >
        <div class="col-lg-12 p-0 submenu-list grid item flexDiv grpDivs col-xs-12 RepeaterDiv grpType_${pf.Sequence} binddiv${pf.ControlId}" id="controldiv${pf.ControlId}">
                    <div style="display:none" id="EditId${pf.Sequence}"></div>
                    <div style="display:none" id="LastId${pf.Sequence}">${savedcnt}</div>
					 <div class="row group-row  hideOnSummary"></div>
                    <div class="col-lg-12 col-xs-12 St">
						<div class="col-lg-12 col-xs-12 m-b-1per noPadding text-center hideOnSummary">
							<input type="button" class="btn button-bordered l-s-1px RepeaterBtn mt-4"  onclick="AddRepeaterRows(${pf.Sequence},${pf.ControlId})" value="Add ${pf.Caption}" />
						</div>
                        <br/>
						<div class="col-lg-12 col-xs-12 table-responsive noPadding" id="RepeaterSummary${pf.Sequence}">${str1}</div>
					</div>
        
</div>
        </div>
        </div>
        <div>`

    return str
}
var validNominee = false
var datacheck = 0

function AddRepeaterRows(Sequence, ControlId) {
    if (ValidateRepeater(Sequence, ControlId)) {
        if (ControlId.id == 'RepeaterNominee') {
            let relationToAdd = $('#Drd_NomineeRelation').val()
            let isSamerelation = false
            datacheck = 0
            if ($('#EditId' + Sequence).html() == '') {
                //check for-Same Nominee relation shouldn't be added twice
                isSamerelation = nomineeValidation(1)
                if (isSamerelation == true) return false
                //calculate Nominee percentage
                $('#RepeaterTableRepeaterNominee tbody tr')
                    .find('td:eq(5)')
                    .each(function (i, dataFirst) {
                        datacheck += Number($(dataFirst).text())
                    })
            } // if user edits particular row
            else {
                let editedrowId = $('#EditId' + Sequence).html()
                let editedRelation = $('#TR_' + Sequence + '_' + editedrowId)
                    .find('td:eq(3)')
                    .attr('data-value')
                if (relationToAdd != editedRelation)
                    //if while editing user changes relation, check if relation already exists
                    isSamerelation = nomineeValidation(1)
                if (isSamerelation == true) return false
                //calculate Nominee percentage
                $('#RepeaterTableRepeaterNominee tbody tr')
                    .not('#TR_' + Sequence + '_' + editedrowId)
                    .find('td:eq(5)')
                    .each(function (i, dataFirst) {
                        datacheck += Number($(dataFirst).text())
                    })
            }
            /* if ($('#RepeaterTableRepeaterNominee tr').length == 1) {
                $("#RepeaterTableRepeaterNominee").hide();
            }*/
            //Nominee share per cannot be 0.
            if (Number($('#Txt_SharePercentage').val()) == 0) {
                showMsgBox({
                    type: 'error',
                    msg: 'Nominee Share Percentage cannot be zero.',
                })
                return false
            }
            //check for Nominee percentage to be 100
            let totalPer = Number($('#Txt_SharePercentage').val()) + datacheck
            if (totalPer == 100) {
                $('#RepeaterNominee')
                    .find('.form-control')
                    .not('#ageTxt_NomineeDOB')
                    .each(function (e) {
                        $(this).attr('disabled', 'disabled')
                        $('#RepeaterNominee')
                            .find('.RepeaterBtn')
                            .attr('disabled', 'disabled')
                    })
            } else if (totalPer < 100) {
                $('#RepeaterNominee')
                    .find('.form-control')
                    .not('#ageTxt_NomineeDOB')
                    .each(function (e) {
                        $(this).removeAttr('disabled', 'disabled')
                        $('#RepeaterNominee')
                            .find('.RepeaterBtn')
                            .removeAttr('disabled', 'disabled')
                    })
            }
            if (totalPer > 100) {
                showMsgBox({
                    type: 'error',
                    msg: 'Total Percentage including all Nominee should be 100',
                })
                return false
            }
            validNominee = true
        } else if (ControlId.id == 'RepeaterFamilyHistory') {
            //check for-Same Family Member shouldn't be added twice
            let memberToAdd = $('#Drd_FamilyMember').val()
            let isSamemember = false
            if ($('#EditId' + Sequence).html() == '') {
                isSamemember = nomineeValidation(2)
            } else {
                let editedrowId = $('#EditId' + Sequence).html()
                let editedMember = $('#TR_' + Sequence + '_' + editedrowId)
                    .find('td:eq(0)')
                    .attr('data-value')
                if (memberToAdd != editedMember)
                    //if while editing user changes member, check if member already exists
                    isSamemember = nomineeValidation(2)
            }
            if (isSamemember == true) return false
        }
        var ctrls = $.grep(Controls, function (i) {
            return i.ParentId == ControlId.id
        })
        var NewId = 1
        if ($('#EditId' + Sequence).html() == '') {
            NewId = Number($('#LastId' + Sequence).html()) + 1
            $('#LastId' + Sequence).html(NewId)
        } else {
            NewId = $('#EditId' + Sequence).html()
        }

        var str = "<tr id='TR_" + Sequence + '_' + NewId + "'>"
        $.each(ctrls, function () {
            var controltype = this.ControlType
            var controlId = this.ControlId
            if (this.VisibleCondition == 1) {
                if (controltype == 'Radio') {
                    str +=
                        "<td id ='" +
                        controlId +
                        '_' +
                        NewId +
                        "' data-field-type='" +
                        controltype +
                        "'> " +
                        $($('#' + controlId).find('input:checked'))
                            .next()
                            .html()
                            .trim() +
                        '</td > '
                    $('#' + controlId)
                        .find('input:checked')
                        .removeAttr('checked')
                } else if (controltype == 'DOB') {
                    str +=
                        "<td id ='" +
                        controlId +
                        '_' +
                        NewId +
                        "' data-field-type='" +
                        controltype +
                        "' data-value='" +
                        $('#ageTxt_NomineeDOB').val() +
                        "'>" +
                        $('#' + controlId).val() +
                        '</td>'
                    $('#' + controlId).val('')
                    $('#age' + controlId).val(0)
                } else if (controltype == 'Dropdown') {
                    let orgvalue = $('#' + controlId).val()
                    let text = $('#' + controlId + ' option:selected').text()
                    let value = orgvalue == '-1' ? '' : orgvalue
                    text = orgvalue == '-1' ? '' : text
                    str +=
                        "<td id ='" +
                        controlId +
                        '_' +
                        NewId +
                        "' data-value='" +
                        value +
                        "' data-field-type='" +
                        controltype +
                        "'>" +
                        text +
                        '</td>'
                    $('#' + controlId).val('-1')
                } else {
                    str +=
                        "<td id ='" +
                        controlId +
                        '_' +
                        NewId +
                        "' data-field-type='" +
                        controltype +
                        "'>" +
                        $('#' + controlId).val() +
                        '</td>'
                    $('#' + controlId).val('')
                }
            }
        })

        str +=
            "<td><div class='d-flex'><i class='far fa-edit cursor-pointer' id='EditRepeater' onclick='EditRepeater(\"" +
            Sequence +
            '","' +
            NewId +
            '","' +
            ControlId.id +
            "\")' value='Edit'></i>&nbsp;&nbsp;|&nbsp;&nbsp;\
                <i class='far fa-trash-alt cursor-pointer' onclick='DeleteRepeater(\"" +
            Sequence +
            '","' +
            NewId +
            '","' +
            ControlId.id +
            "\")' value='Delete'></i></div></td></tr>"

        if ($('#EditId' + Sequence).html() != '') {
            $(str).replaceAll($('#TR_' + Sequence + '_' + NewId))
        } else {
            $('#RepeaterTable' + ControlId.id).append(str)
        }
        $('#EditId' + Sequence).html('')

        if (
            $('#RepeaterTable' + ControlId.id)
                .find('tbody')
                .is(':empty')
        ) {
            $('#RepeaterTable' + ControlId.id).hide()
        } else {
            $('#RepeaterTable' + ControlId.id).show()
        }
        $('#GrpAppointeeDetails').addClass('hide')
        if (ControlId.id == 'RepeaterNominee') {
            //Check if anyone in Nominee has age<18 , show Appointee section
            appointeeHideShow()

            //Making Save btn as add again
            $('#RepeaterNominee')
                .find('.RepeaterBtn')
                .removeClass('button-filled')
                .addClass('button-bordered')

            $('#' + ControlId.id).find('.RepeaterBtn')[0].value = 'ADD NOMINEE'
        }

        return
    }
}
function appointeeHideShow() {
    $('#RepeaterTableRepeaterNominee tbody tr')
        .find('td:eq(2)')
        .each(function (j, dataSecond) {
            let age = $(dataSecond).attr('data-value')
            if (Number(age) < 18) $('#GrpAppointeeDetails').removeClass('hide')
        })
}
function nomineeValidation(source) {
    //source-1 => from Nominee relation, source-2=> Family history member
    let flag = 0
    let multipleTimeAllowed = [
        'Others',
        'Son',
        'Daughter',
        'Children',
        'Brother',
        'Sister',
        'Grandson',
        'Granddaugh',
    ]
    if (source == 1) {
        let relationToAdd = $('#Drd_NomineeRelation').val()
        let relationText = $('#Drd_NomineeRelation option:selected').text()
        if (!multipleTimeAllowed.contains(relationToAdd)) {
            $('#RepeaterTableRepeaterNominee tbody tr')
                .find('td:eq(3)')
                .each(function (index, data) {
                    let relation = $(data).attr('data-value')

                    if (relation == relationToAdd) {
                        flag = 1
                        showMsgBox({
                            type: 'error',
                            msg: `Nominee with relation ${relationText} is already added. Please add different Nominee.`,
                        })
                        return // break out of each loop
                    }
                })
        }
    } else {
        let memberToAdd = $('#Drd_FamilyMember').val()
        let memberText = $('#Drd_FamilyMember option:selected').text()
        if (!multipleTimeAllowed.contains(memberToAdd)) {
            $('#RepeaterTableRepeaterFamilyHistory tbody tr')
                .find('td:eq(0)')
                .each(function (index, data) {
                    let member = $(data).attr('data-value')
                    if (member == memberToAdd) {
                        flag = 1
                        showMsgBox({
                            type: 'error',
                            msg: `Family member-${memberText} is already added.`,
                        })
                        return
                    }
                })
        }
    }
    if (flag == 0) return false
    else return true
}
function EditRepeater(Sequence, Id, ControlId) {
    $('#RepeaterTable' + ControlId + ' tbody tr').removeClass('active-row')
    $('#TR_' + Sequence + '_' + Id).addClass('active-row')

    var ctrls = $.grep(Controls, function (i) {
        return i.ParentId == ControlId
    })

    $('#EditId' + Sequence).html(Id)

    $.each(ctrls, function (index) {
        var controltype = this.ControlType
        var controlId = this.ControlId
        if (this.VisibleCondition == 1) {
            var Value = $('#TR_' + Sequence + '_' + Id)
                .find('#' + controlId + '_' + Id)
                .html()

            switch (controltype) {
                case 'Radio':
                    $('#' + controlId)
                        .find('input')
                        .each(function () {
                            if ($($(this).next()).html().trim() == Value)
                                $(this).prop('checked', true)
                            else $(this).removeAttr('checked')
                        })
                    break
                case 'Dropdown':
                    let drpVal = $('#TR_' + Sequence + '_' + Id)
                        .find('#' + controlId + '_' + Id)
                        .attr('data-value')
                    if (
                        drpVal == 'null' ||
                        drpVal == '' ||
                        drpVal == undefined
                    ) {
                        $('#controldiv' + controlId).hide()
                        $('#' + controlId).hide()
                        Value = ''
                    } else {
                        $('#controldiv' + controlId).show()
                        $('#' + controlId).show()
                        Value = drpVal
                    }

                    $('#' + controlId).val(Value)
                    break
                case 'DOB':
                    let dob = moment(Value, 'DD MMM YYYY', true).format(
                        'DD MMM YYYY'
                    )
                    $('#' + controlId).datepicker()
                    $('#' + controlId).datepicker('setDate', new Date(dob))
                    $('#' + controlId)
                        .val(dob)
                        .trigger('change')
                        .trigger('blur')

                    break
                default:
                    $('#' + controlId).val(Value)
            }
        }
    })
    if (ControlId == 'RepeaterNominee') {
        //Making Save btn as add again
        $('#RepeaterNominee').find('.RepeaterBtn')[0].value = 'SAVE'
        $('#RepeaterNominee')
            .find('.RepeaterBtn')
            .removeAttr('disabled', 'disabled')
        $('#RepeaterNominee')
            .find('.RepeaterBtn')
            .removeClass('button-bordered')
            .addClass('button-filled')

        $('#RepeaterNominee')
            .find('.form-control')
            .not('#ageTxt_NomineeDOB')
            .each(function (e) {
                $(this).removeAttr('disabled', 'disabled')
            })
    }
}
var tablePerCheck = 0
function DeleteRepeater(Sequence, Id, ControlId) {
    tablePerCheck = 0
    $('#TR_' + Sequence + '_' + Id).remove()
    if (ControlId == 'RepeaterNominee') {
        $('#RepeaterNominee')
            .find('.form-control')
            .not('#ageTxt_NomineeDOB')
            .each(function (e) {
                $(this).removeAttr('disabled', 'disabled')
            })
    }
    if ($('#RepeaterTableRepeaterNominee tr').length == 1) {
        $('#RepeaterNominee')
            .find('.RepeaterBtn')
            .removeAttr('disabled', 'disabled')
        $('#RepeaterTableRepeaterNominee').hide()
    }

    $('#RepeaterTableRepeaterNominee tbody tr')
        .find('td:eq(5)')
        .each(function (i, dataFirst) {
            tablePerCheck += Number($(dataFirst).text())
        })

    if ($('#RepeaterTableRepeaterFamilyHistory tr').length == 1) {
        $('#RepeaterTableRepeaterFamilyHistory').hide()
    }

    //check for Nominee percentage to be 100
    if (tablePerCheck == 100) {
        $('#RepeaterNominee').find('.RepeaterBtn').attr('disabled', 'disabled')
    } else if (tablePerCheck < 100) {
        $('#RepeaterNominee')
            .find('.RepeaterBtn')
            .removeAttr('disabled', 'disabled')
    }
}

function clearValidation(ControlId) {
    if ($('#Error' + ControlId).hasClass('ErrorFromConditionMaster')) return

    $('#Req' + ControlId).addClass('hide')
    $('#Error' + ControlId).addClass('hide')
    $('#controldiv' + ControlId)
        .find("input[controltype ='Text']")
        .removeClass('errorinputbox')
    $('#controldiv' + ControlId)
        .find("select[controltype ='Dropdown']")
        .removeClass('errorinputbox')
    $('#controldiv' + ControlId)
        .find("textarea[controltype ='TextArea']")
        .removeClass('errorinputbox')
    $('#controldiv' + ControlId)
        .find("input[controltype ='DOB']")
        .removeClass('errorinputbox')
}

function ValidateRepeater(Sequence, ControlId) {
    var valid = true
    let RepeaterId = ControlId.id
    $('#' + RepeaterId)
        .find('.ReqMessageDiv')
        .addClass('hide')
    $('#' + RepeaterId)
        .find('.ValidationError')
        .addClass('hide')

    $('#' + RepeaterId)
        .find('.required:visible')
        .each(function (f, g) {
            var controltype = $(g).attr('controltype')
            var ControlId = g.id
            if (controltype == 'CheckBox') {
                var len = $('#' + ControlId).find('input:checked').length
                if (len == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else if (controltype == 'Radio') {
                if ($('#' + ControlId).find('input:checked').length == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else if (controltype == 'Dropdown') {
                if (
                    $('#' + ControlId).val() == '' ||
                    $('#' + ControlId).val() == '-1'
                ) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else {
                if (
                    $('#' + ControlId).val() == undefined ||
                    $('#' + ControlId).val() == ''
                ) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            }
        })

    $('#' + RepeaterId)
        .find("input[controltype='Text']")
        .each(function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            var Min = parseInt($('#' + ControlId).attr('minlength'))
            var Max = parseInt($('#' + ControlId).attr('maxlength'))

            if (len < Min || (len > Max && Max > 0)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Minimum ' + Min + ' number of characters required.'
                )
                //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
            }
        })
    $('#' + RepeaterId)
        .find("input[controltype='Number']")
        .each(function (f, g) {
            var ControlId = g.id
            var value = parseInt($('#' + ControlId).val())
            var Min = parseInt($('#' + ControlId).attr('minvalue'))
            var Max = parseInt($('#' + ControlId).attr('maxvalue'))

            if (value < Min || (value > Max && Max > Min)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Value should be between ' + Min + ' and ' + Max + '.'
                )
            }
        })
    $('#' + RepeaterId)
        .find("input[controltype='Email']")
        .each(function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            var Min = parseInt($('#' + ControlId).attr('minlength'))
            var Max = parseInt($('#' + ControlId).attr('maxlength'))

            if (len < Min || (len > Max && Max > 0)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Minimum ' + Min + ' number of characters required.'
                )
                //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
            }
        })
    $('#' + RepeaterId)
        .find("div[controltype='CheckBox']")
        .each(function (f, g) {
            var ControlId = g.id
            var len = parseInt($('#' + ControlId).find('input:checked').length)
            var Min = parseInt($('#' + ControlId).attr('minlength'))
            var Max = parseInt($('#' + ControlId).attr('maxlength'))

            if (len < Min || (len > Max && Max > 0)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Must select minimum ' +
                        Min +
                        ' and maximum ' +
                        Max +
                        ' options.'
                )
            }
        })

    return valid
}

function CreateSection(pf) {
    var str =
        '<div class="col-lg-12 submenu-list grid sectionDivs col-xs-12 parentDiv sectionType_' +
        pf.Sequence +
        ' " id="parentControlDiv' +
        pf.ControlId +
        '"> \
                    <div class="col-lg-12 col-md-12 noPadding binddiv' +
        pf.ControlId +
        '" id="' +
        pf.ControlId +
        '">\
                    </div>\
                </div>'

    return str
}

function CreatePage(pf, idx) {
    var islastpage = '0'
    if (pageArr.length == parseInt(pf.StepID)) {
        islastpage = '1'
    }

    let card = ''
    {
        card =
            ' <div class="row"  id="' +
            pf.ControlId +
            '">\
                   <div id="accordion' +
            pf.StepID +
            '" class="col p-0 prop-content pageDiv"></div>\
                </div>'
    }

    var str =
        ' <div class="tab-pane pt-0 p-0-mob formPage fade col-12 stepDiv' +
        pf.StepID +
        '" id="controldiv' +
        pf.ControlId +
        '" role="tabpanel" aria-labelledby="controldiv' +
        pf.ControlId +
        '" dataStepID="' +
        pf.StepID +
        '"  PageId="' +
        pf.ControlId +
        '" StepGroup="' +
        pf.StepGroupID +
        '" page-idx="' +
        idx +
        '" last-page="' +
        islastpage +
        '" hide-review="' +
        pf.HideReview +
        '">\
                  ' +
        card +
        '</div>'
    return str
}

function CreateSpace(pf) {
    var str =
        '<div class="' +
        fieldWidth +
        '" id="' +
        pf.ControlId +
        '" style="min-height:20px;"> \
                </div>'

    return str
}

function CreateSubSection(pf, idx) {
    var str =
        '<div class="col-lg-12 grid item subSectionDivs flexDiv ui-state-default col-xs-12 section_' +
        idx +
        ' binddiv' +
        pf.ControlId +
        '" id="' +
        pf.ControlId +
        '" style="border:none;padding: 5px 10px;min-height: 200px;border-radius: 5px;background:#fff;margin-bottom: 15px;margin-top: 10px;"></div> \
    <div class="col-lg-12 col-xs-12 text-center NextPrevDiv NextPrevDiv' +
        idx +
        '"><button class="btn btn-ghost btn-small l-s-1px sofia uppercase" id="prevBtn_' +
        idx +
        '" type="button" onclick="prevSection(' +
        pf.ParentId +
        ', ' +
        idx +
        ')">Previous</button>&nbsp;&nbsp;<button class="btn btn-default btn-xs hoverBtn l-s-1px" id="nextBtn_' +
        idx +
        '" type="button" onclick="nextSection(' +
        pf.ParentId +
        ', ' +
        idx +
        ')">Next</button></div>'
    return str
}

function createProductControl(pf) {
    var str =
        '<div class="col-lg-12 submenu-list prodControlDivs parentDiv grid col-xs-12 prodControl_' +
        pf.Sequence +
        ' " id="controldiv' +
        pf.ControlId +
        '" style="min-height: 300px;"> \
                    <div class="col-lg-8 col-xs-12 boxHeader ' +
        (pf.ShowCaption == 1 ? 'show' : 'hide') +
        ' noPadding Caption' +
        pf.Sequence +
        '">\
                        ' +
        pf.Caption +
        '\
                    </div>\
                    <div class="col-lg-12 col-md-12 noPadding controldiv' +
        pf.Sequence +
        '">\
                         <div style="display:none" class="sequenceDiv">' +
        pf.Sequence +
        '</div>\
                        <div class="col-lg-12 col-xs-12 m-b-1per">\
                            <label class="riderLabel">Product Name</label>\
                        </div><div id="ProductDiv"></div>'
    var Riders = $.parseJSON($('#hdnRiderKeywords').val())
    for (var j = 0; j < Riders.length; j++) {
        str +=
            '<div class="col-lg-12 col-xs-12 m-b-1per">\
                            <label class="riderLabel">' +
            Riders[j].RiderName +
            '</label>\
                        </div><div id="Rider' +
            Riders[j].ProductId +
            '"></div>'
    }
    str += ' </div></div>'

    return str
}

function openFile(e, seq) {
    $('#fileInput_' + seq).trigger('click')
}

function nextSection(sequence, idx) {
    $('.controldiv' + sequence)
        .find('.subSectionDivs')
        .hide()
    $('.controldiv' + sequence)
        .find('.NextPrevDiv')
        .hide()

    $('.controldiv' + sequence)
        .find('.section_' + (idx + 1))
        .show('slide', { direction: 'right' }, 200)
    $('.controldiv' + sequence)
        .find('.NextPrevDiv' + (idx + 1))
        .show('slide', { direction: 'right' }, 200)
    return
}

function prevSection(sequence, idx) {
    $('.controldiv' + sequence)
        .find('.subSectionDivs')
        .hide()
    $('.controldiv' + sequence)
        .find('.NextPrevDiv')
        .hide()

    $('.controldiv' + sequence)
        .find('.section_' + (idx - 1))
        .show('slide', { direction: 'left' }, 200)
    $('.controldiv' + sequence)
        .find('.NextPrevDiv' + (idx - 1))
        .show('slide', { direction: 'left' }, 200)
}

var isReview = 0

function ValidatePage(idx, lastpage, makepay) {
    var valid = true
    $('.ReqMessageDiv').addClass('hide')
    // $(".ValidationError").addClass("hide");

    var SaveControls = []
    $('.formPage:visible .RepeaterDiv')
        .find('.required')
        .each(function () {
            $(this).addClass('Rrequired')
            //$(this).removeClass("required");
        })

    $('.formPage:visible')
        .find('.required:visible')
        .each(function (f, g) {
            var controltype = $(g).attr('controltype')
            var ControlId = g.id

            if (controltype == 'CheckBox') {
                var len = $('#' + ControlId).find('input:checked').length
                if (len == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else if (controltype == 'Radio') {
                if ($('#' + ControlId).find('input:checked').length == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else {
                if (
                    $('#' + ControlId).val() == undefined ||
                    $('#' + ControlId)
                        .val()
                        .trim() == ''
                ) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            }
        })

    $(".formPage:visible input[controltype='Text']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            if (len != 0) {
                var Min = parseInt($('#' + ControlId).attr('minlength'))
                var Max = parseInt($('#' + ControlId).attr('maxlength'))

                if (len < Min || (len > Max && Max > 0)) {
                    valid = false
                    $('#Error' + ControlId).removeClass('hide')
                    $('#Error' + ControlId).html(
                        'Minimum ' + Min + ' number of characters required.'
                    )
                    //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
                }
            }
        }
    )
    $(".formPage:visible input[controltype='Number']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var value = parseInt($('#' + ControlId).val())
            var Min = parseInt($('#' + ControlId).attr('minvalue'))
            var Max = parseInt($('#' + ControlId).attr('maxvalue'))

            if (value < Min || (value > Max && Max > Min)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Value should be between ' + Min + ' and ' + Max + '.'
                )
            }
        }
    )
    $(".formPage:visible input[controltype='Email']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            if (len != 0) {
                var Min = parseInt($('#' + ControlId).attr('minlength'))
                var Max = parseInt($('#' + ControlId).attr('maxlength'))

                if (len < Min || (len > Max && Max > 0)) {
                    valid = false
                    $('#Error' + ControlId).removeClass('hide')
                    $('#Error' + ControlId).html(
                        'Minimum ' + Min + ' number of characters required.'
                    )
                    //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
                }
            }
        }
    )
    $(".formPage:visible div[controltype='CheckBox']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = parseInt($('#' + ControlId).find('input:checked').length)
            var Min = parseInt($('#' + ControlId).attr('minlength'))
            var Max = parseInt($('#' + ControlId).attr('maxlength'))

            if (len < Min || (len > Max && Max > 0)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Must select minimum ' +
                        Min +
                        ' and maximum ' +
                        Max +
                        ' options.'
                )
            }
        }
    )

    $('.formPage:visible .RepeaterDiv')
        .find('.Rrequired')
        .each(function () {
            $(this).addClass('required')
            $(this).removeClass('Rrequired')
        })

    if ($('.formPage:visible .ValidationError:visible').length > 0) {
        valid = false
    }

    if (valid) {
        PartialSave(
            idx,
            $('.pageDiv:visible')[0].id,
            $('.pageDiv:visible').attr('datastepid')[0],
            lastpage
        )
    }

    return valid
}

function PartialSave(idx, PageId, StepID, lastpage, summaryFlag) {
    var ControlArr = ReadPageData(idx, PageId)
    var obj = {}
    obj.UniqueId = $('#UniqueId').val()
    obj.StepID = StepID
    obj.ProductID = $('#hdnProductId').val()

    //obj.Controls = JSON.stringify( ControlArr ).split( "\\" ).join( "\\\\" ).split( "'" ).join( "\\\'" );
    obj.Controls = JSON.stringify(ControlArr)

    return new Promise(function (resolve, reject) {
        $.ajax({
            type: 'POST',
            url: WebsiteUrl + 'ProposalForm/SavePurchaseFormPartial',
            data: JSON.stringify(obj),
            contentType: 'application/json; charset=utf-8',
            dataType: 'json',
            async: 'true',
            statusCode: {
                400: function (response) {
                    console.log('ajax.statusCode: 404')
                    redirectTo(
                        WebsiteUrl +
                            'Error/Exception?errorMessage=Bad request & errorCode=400',
                        0
                    )
                },
            },
            success: function (data) {
                resolve(data)
            },
            failure: function (err) {
                reject(err)
            },
        })
    })
}

function openInfo(id) {
    $(`a[href="#controldiv${id}"]`).tab('show')
}

function ReadPageData(idx, PageId) {
    var ControlArr = []
    var Id = $('#hdnBiId').val()
    //var Item = { PIId: Id, PControlId: "_DisplayPage", PValue: PageId };
    //ControlArr.push(Item);
    /*if (document.getElementById('hdnIsMultiNominee').value == "0") {
        if (idx == 1) {
            $('.RepeaterBtn').trigger('click');
        }
    }*/
    $('#' + PageId)
        .find(
            "input[controltype='Text'],input[controltype='Number'],input[controltype='Email'],input[controltype='DOB'],input[controltype='Date'],textarea,select"
        )
        .not(
            $('.RepeaterDiv').find(
                "input[controltype='Text'],input[controltype='Number'],input[controltype='Email'],input[controltype='DOB'],input[controltype='Date'],textarea,select"
            )
        )
        .each(function (f, g) {
            var ControlId = g.id

            var Value = $('#' + ControlId).val()

            var caption = $('#' + ControlId).attr('data-caption')
            var idenid = $('#' + ControlId).attr('data-idenid')
            if (
                g.name == 'amount-field' &&
                Value != undefined &&
                Value.length > 0
            ) {
                Value = Value.split(',').join('')
            }
            if ($('#' + ControlId).is(':hidden') && Value == '-1') {
                Value == ''
            }

            var Item = {
                PIId: idenid,
                PControlId: ControlId,
                PValue: Value,
                PCaption: caption,
            }
            ControlArr.push(Item)
        })

    $('#' + PageId)
        .find("div[controltype='CheckBox']")
        .not($('.RepeaterDiv').find("div[controltype='CheckBox']"))
        .each(function (f, g) {
            var ControlId = g.id
            var Value = $(this)
                .find('input:checked')
                .map(function () {
                    return $(this).val()
                })
                .get()
                .join(',')
            var caption = $('#' + ControlId).attr('data-caption')
            var idenid = $('#' + ControlId).attr('data-idenid')

            var Item = {
                PIId: idenid,
                PControlId: ControlId,
                PValue: Value,
                PCaption: caption,
            }
            ControlArr.push(Item)
        })

    $('#' + PageId)
        .find("div[controltype='Radio']")
        .not($('.RepeaterDiv').find("div[controltype='Radio']"))
        .each(function (f, g) {
            var ControlId = g.id
            if ($('#' + ControlId).find('input:checked').length != 0) {
                var Value = $('#' + ControlId)
                    .find('input:checked')
                    .val()
                var caption = $('#' + ControlId)
                    .find('input:checked')
                    .attr('data-caption')
                var idenid = $('#' + ControlId).attr('data-idenid')

                var Item = {
                    PIId: idenid,
                    PControlId: ControlId,
                    PValue: Value,
                    PCaption: caption,
                }

                ControlArr.push(Item)
            }
        })

    $('#' + PageId)
        .find('.RepeaterDiv table')
        .each(function (f, g) {
            var ControlId = g.id.replace('RepeaterTable', '')
            var TableId = g.id
            var idenid = $(this).attr('data-idenid')
            var caption = $(this).attr('data-caption')
            var RepeaterArr = []
            $('#' + TableId + ' tbody')
                .find('tr')
                .each(function () {
                    var obj = {}
                    $(this)
                        .find('td:not(:last-child)')
                        .each(function () {
                            let Id = $(this).attr('id')
                            let fieldType = $(this).attr('data-field-type')
                            let value
                            let displayValue = $(this).html()
                            if (fieldType == 'Dropdown')
                                value = $(this).attr('data-value')
                            else value = $(this).html()
                            obj[Id] = {
                                fieldType: fieldType,
                                value: value,
                                displayValue: displayValue,
                            }
                        })
                    RepeaterArr.push(obj)
                })
            var Item = {
                PIId: idenid,
                PControlId: ControlId,
                PValue: JSON.stringify(RepeaterArr),
                PCaption: caption,
            }
            ControlArr.push(Item)
        })
    //Updating KYC Address Flag

    return ControlArr
}

function ValidateTextBox(ControlId, Message, RegexFailedMessage) {
    //If error from condition master is shown then donot validate further
    if ($('#Error' + ControlId).hasClass('ErrorFromConditionMaster')) return

    $('#Error' + ControlId).addClass('hide')
    $('#controldiv' + ControlId)
        .find("input[controltype ='Text']")
        .removeClass('errorinputbox')
    var len = $('#' + ControlId).val().length
    var Min = parseInt($('#' + ControlId).attr('minlength'))
    var Max = parseInt($('#' + ControlId).attr('maxlength'))
    var RegEx = new RegExp($('#' + ControlId).attr('pattern'))

    if (len == 0 || len == undefined) return

    if (
        RegEx != undefined &&
        RegEx != '' &&
        !RegEx.toString().includes('null')
    ) {
        if (
            !RegEx.test(
                $('#' + ControlId)
                    .val()
                    .trim()
            )
        ) {
            var messagetoshow = ''
            if (RegexFailedMessage.toUpperCase() != 'NULL')
                messagetoshow = RegexFailedMessage
            else if (Message == 'Please check minimum value')
                messagetoshow = 'Invalid Input.'
            else messagetoshow = Message

            showerroroncontrol(ControlId, messagetoshow, false)
            return
        }
    }
    if (len < Min || (len > Max && Max > 0 && isNaN(Max) == false)) {
        var messagetoshow = ''
        if (len < Min)
            messagetoshow = 'Minimum ' + Min + ' number of characters required.'
        else if (len > Max && Max > 0)
            messagetoshow = 'Maximum ' + Max + ' number of characters allowed.'
        else messagetoshow = Message
        showerroroncontrol(ControlId, messagetoshow, false)
    }
}

function showerroroncontrol(ControlId, Message, isErrorFromConditionMaster) {
    $('#Error' + ControlId).removeClass('hide')
    $('#controldiv' + ControlId)
        .find("input[controltype ='Text']")
        .addClass('errorinputbox')
        .removeAttr('disabled')
    $('#Error' + ControlId).html(Message)
    if (
        isErrorFromConditionMaster == true &&
        !$('#Error' + ControlId).hasClass('ErrorFromConditionMaster')
    ) {
        $('#Error' + ControlId).addClass('ErrorFromConditionMaster')
    }
}

function removeerroroncontrol(ControlId) {
    $('#Error' + ControlId).removeClass('ErrorFromConditionMaster')
}

function ValidateNumber(ControlId, Message) {
    // var ControlId = ControlId.id;
    $('#Error' + ControlId).addClass('hide')
    var value = parseInt($('#' + ControlId).val())
    var Min = parseInt($('#' + ControlId).attr('minvalue'))
    var Max = parseInt($('#' + ControlId).attr('maxvalue'))

    if (value < Min || (value > Max && Max > Min)) {
        $('#Error' + ControlId).removeClass('hide')
        if (Message == 'Please check minimum value') {
            $('#Error' + ControlId).html(
                'Minimum ' + Min + ' number of characters required.'
            )
        } else $('#Error' + ControlId).html(Message)

        //$("#Error" + ControlId).html("Value should be between " + Min + " and " + Max + ".");
    }
}

function ValidateEmail(ControlId) {
    // var ControlId = ControlId.id;
    $('#Error' + ControlId).addClass('hide')
    var len = $('#' + ControlId).val().length
    var Min = parseInt($('#' + ControlId).attr('minlength'))
    var Max = parseInt($('#' + ControlId).attr('maxlength'))

    if (
        len > 0 &&
        !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(
            $('#' + ControlId).val()
        )
    ) {
        $('#Error' + ControlId).removeClass('hide')
        $('#Error' + ControlId).html('Invalid Email address.')
    } else if (len < Min || (len > Max && Max > 0)) {
        $('#Error' + ControlId).removeClass('hide')
        $('#Error' + ControlId).html(
            'Minimum ' + Min + ' number of characters required.'
        )
        //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
    }
}

function ValidateCheckBox(ControlId) {
    // var ControlId = ControlId.id;
    $('#Error' + ControlId).addClass('hide')
    var len = $('#' + ControlId).val().length
    var len = parseInt($('#' + ControlId).find('input:checked').length)
    var Min = parseInt($('#' + ControlId).attr('minlength'))
    var Max = parseInt($('#' + ControlId).attr('maxlength'))

    if (len < Min || (len > Max && Max > 0)) {
        $('#Error' + ControlId).removeClass('hide')
        $('#Error' + ControlId).html(
            'Minimum ' + Min + ' number of characters required.'
        )
        //$("#Error" + ControlId).html("Must select minimum " + Min + " and maximum " + Max + " options.");
    }
}

function updatelist() {
    var isValid = true
    $('#optionTable input[type=text]').each(function () {
        var element = $(this)
        if (element.val() == '') {
            isValid = false
        }
    })

    if (!isValid) {
        alert('Please fill all textboxes.')
        return
    }

    var seq = $('#pSequence').val()
    $.each(Lists, function (index) {
        if (Lists[index].Sequence == seq) {
            Lists[index].list = []
            $.each($('#optionTable tr'), function (trow) {
                if ($(this).find('input').length == 3) {
                    var chk = $(this).find('input')[0]
                    var val = $(this).find('input')[2]
                    var txt = $(this).find('input')[1]
                    Lists[index].list.push([
                        $(val).val(),
                        $(txt).val(),
                        $(chk).is(':checked') ? 1 : 0,
                    ])
                }
            })
        }
    })
    if (document.getElementById('controlType').innerHTML == 'Radio')
        UpdateRadio(seq)
    else if (document.getElementById('controlType').innerHTML == 'CheckBox')
        UpdateCheckbox(seq)
    else if (document.getElementById('controlType').innerHTML == 'Dropdown')
        UpdateDropdown(seq)

    $('#optionModal').modal('hide')
}

function updateControls() {
    controlHtml = ''
    filterControl = ''
    conditionControl = ''
    listControl = ''

    filterControl = '<option selected>Select</option>'
    conditionControl = '<option selected>Select</option>'
    for (var i = 0; i < Controls.length; i++) {
        controlHtml +=
            "<option value='" +
            Controls[i].ControlId +
            "'>" +
            Controls[i].ControlId +
            '</option>'
        if (
            Controls[i].ControlType != 'H1' &&
            Controls[i].ControlType != 'H2' &&
            Controls[i].ControlType != 'H3' &&
            Controls[i].ControlType != 'Divide' &&
            Controls[i].ControlType != 'PageBreak'
        ) {
            filterControl +=
                "<option value='" +
                Controls[i].ControlType +
                '_' +
                Controls[i].Sequence +
                "' >" +
                Controls[i].ControlId +
                '</option>'
        }
    }

    $('.controlFilter').append(controlHtml)
    $('.filterControl').append(filterControl)
    $('.fieldControl').trigger('chosen:updated')
}

function setConditionControl(e, id) {
    conditionControl = ''
    listControl = ''
    var ruleCnt = $(e).parent().parent().parent().attr('id').split('_')[2]
    var conditionList = GetDropdown(
        $(e).find('option:selected').attr('value').split('_')[0]
    )
    var sequenceNo = $(e).find('option:selected').attr('value').split('_')[1]

    $(e)
        .parent()
        .nextAll('#conditionControlDiv_' + ruleCnt)
        .find('#conditionControl_' + ruleCnt)
        .empty()

    for (var i = 0; i < conditionList.length; i++) {
        conditionControl +=
            "<option value='" +
            conditionList[i][0] +
            "'>" +
            conditionList[i][1] +
            '</option>'
    }
    $(e)
        .parent()
        .nextAll('#conditionControlDiv_' + ruleCnt)
        .find('#conditionControl_' + ruleCnt)
        .append(conditionControl)

    for (var j = 0; j < Lists.length; j++) {
        if (sequenceNo == Lists[j].Sequence) {
            $(e)
                .parent()
                .nextAll('#listControlDiv_' + ruleCnt)
                .empty()
            listControl =
                "<select class='form-control matFormCtrl fieldControl listControl' id='listControl_" +
                ruleCnt +
                "'>"
            for (var k = 0; k < Lists[j].list.length; k++) {
                var listValue = Lists[j].list[k]
                listControl +=
                    "<option value='" +
                    listValue[0] +
                    "'>" +
                    listValue[1] +
                    '</option>'
            }
            listControl += '</select>'
            $(e)
                .parent()
                .nextAll('#listControlDiv_' + ruleCnt)
                .append(listControl)
            $(e)
                .parent()
                .nextAll('#listControlDiv_' + ruleCnt)
                .next()
                .show()
            $('.fieldControl').chosen()
            $('.fieldControl').trigger('chosen:updated')
            break
        } else {
            $(e)
                .parent()
                .nextAll('#listControlDiv_' + ruleCnt)
                .empty()
            listControl = ''
            listControl =
                "<input type='text' id='inputControl_" +
                ruleCnt +
                "' class='form-control matFormCtrl listControl' placeholder='Enter Value' style='height: 25px !important;' />"
            $(e)
                .parent()
                .nextAll('#listControlDiv_' + ruleCnt)
                .append(listControl)
        }
    }

    $('.fieldControl').trigger('chosen:updated')
}

function GetDropdown(ControlType) {
    var ids = $.grep(CompareParams, function (i) {
        return i[0] == ControlType
    }).map(function (f) {
        return f[1]
    })

    var list = $.grep(CompareOperations, function (element) {
        return $.inArray(element[0], ids) !== -1
    })

    return list
}

$('a[data-toggle="tab"]').on('shown.bs.tab', function (e) {
    var href = $(e.target).attr('href')
    var $curr = $(".process-model  a[href='" + href + "']").parent()

    $('.process-model li').removeClass()

    $curr.addClass('active')
    $curr.prevAll().addClass('visited')
})

function _calculateAge(birthday) {
    // birthday is a date
    var ageDifMs = Date.now() - birthday.getTime()
    var ageDate = new Date(ageDifMs) // miliseconds from epoch
    if (!isNaN(Math.abs(ageDate.getUTCFullYear() - 1970)))
        return Math.abs(ageDate.getUTCFullYear() - 1970)
    else return ''
}

//file Upload

var filesToUpload = []

$.fn.fileUploader = function (filesToUpload, sectionIdentifier) {
    var fileIdCounter = 0
    this.closest('.files').change(function (evt) {
        var output = []
        var file = evt.target.files[0]

        $('.file').show()
        $('.file_upload').show()

        var data = new FormData()
        data.append(file.name, file)
        data.append('Folder', $('#hdnUploadFolder').val())

        var fileId = sectionIdentifier
        var removeLink =
            '<a class="removeFile" href="#" data-fileid="' +
            fileId +
            "\" title='Remove File' data-toggle='tooltip' ><i class='fa fa-trash-o' style='color:#c52929'></i></a>"
        output.push(
            '<li><strong>',
            escape(file.name),
            "</strong> - <span style='font-size:10px;'>",
            bytesToSize(file.size),
            '</span>&nbsp;&nbsp;',
            removeLink,
            '</li> '
        )

        $.ajax({
            url: 'FileUploadHandler.ashx',
            type: 'POST',
            data: data,
            contentType: false,
            processData: false,
            success: function (result) {
                alert(result)
            },
            error: function (err) {
                alert(err.statusText)
                $(this).children('.fileList').append(output.join(''))
                if ($(this).children('.fileList').children().length == 1) {
                    $('.file').hide()
                    $('.file_upload').hide()
                }
                files1Uploader.clear()
            },
        })
        evt.target.value = null
    })

    $(this).on('click', '.removeFile', function (e) {
        e.preventDefault()

        var fileId = $(this).parent().children('a').data('fileid')
        for (var i = 0; i < filesToUpload.length; ++i) {
            if (filesToUpload[i].id === fileId) filesToUpload.splice(i, 1)
        }

        $(this).parent().remove()
        $('.file').show()
        $('.file_upload').css('display', 'inline-flex')
    })

    this.clear = function () {
        for (var i = 0; i < filesToUpload.length; ++i) {
            if (filesToUpload[i].id.indexOf(sectionIdentifier) >= 0)
                filesToUpload.splice(i, 1)
        }

        $(this).children('.fileList').empty()
    }
    return this
}

function bytesToSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    if (bytes === 0) return 'n/a'
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)), 10)
    if (i === 0) return `${bytes} ${sizes[i]})`
    return `${(bytes / 1024 ** i).toFixed(1)} ${sizes[i]}`
}

function UploadFile(control) {
    var fileUpload = $(control).get(0)
    var files = fileUpload.files

    var data = new FormData()
    for (var i = 0; i < files.length; i++) {
        data.append(files[i].name, files[i])
    }
    data.append('Folder', $('#hdnUploadFolder').val())

    $.ajax({
        url: 'FileUploadHandler.ashx',
        type: 'POST',
        data: data,
        contentType: false,
        processData: false,
        success: function (result) {
            alert(result)
        },
        error: function (err) {
            alert(err.statusText)
        },
    })
}

function getCalenderVal(pf) {
    var dateVal = []
    if (
        pf.Keyword != null &&
        pf.ControlGroup != null &&
        pf.ControlGroup != ''
    ) {
        let age = 0
        let ProdPremData = JSON.parse(
            document.getElementById('HdnProdPremData').value
        )
        {
            age = Number(
                _.pluck(
                    _.filter(ProdPremData, function (num) {
                        return num.Key == pf.Keyword
                    }),
                    'Value'
                )[0]
            )
        }
        if (age != undefined) {
            let today = new Date()
            let birthYear = today.getFullYear() - age
            let fromDate = new Date(
                birthYear - 1,
                today.getMonth(),
                today.getDate()
            )
            let toDate = new Date(birthYear, today.getMonth(), today.getDate())
            dateVal[0] = fromDate
            dateVal[1] = toDate
            return dateVal
        } else {
            return 0
        }
    } else {
        let today = new Date()
        dateVal[0] = new Date(today.getFullYear() - 50)
        dateVal[1] = today
        return dateVal
    }
}

function getPickerAge(pf) {
    if (
        pf.Keyword != null &&
        pf.ControlGroup != null &&
        pf.ControlGroup != ''
    ) {
        let age = 0
        let ProdPremData = JSON.parse(
            document.getElementById('HdnProdPremData').value
        )
        if (
            _.filter(ProdPremData, function (num) {
                return num.Key == pf.Keyword
            }).length > 0
        ) {
            {
                age = Number(
                    _.pluck(
                        _.filter(ProdPremData, function (num) {
                            return num.Key == pf.Keyword
                        }),
                        'Value'
                    )[0]
                )
            }
        } else if (
            pf.DefaultValue != null &&
            pf.DefaultValue != '' &&
            pf.DefaultValue != '' &&
            pf.DefaultValue != undefined
        ) {
            age = calculateAge(pf.DefaultValue)
        }
        if (!isNaN(age)) {
            return age
        } else {
            return 0
        }
    } else {
        return 0
    }
}

const ValidateGroup = () => {
    var valid = true

    $('.ReqMessageDiv').addClass('hide')

    var SaveControls = []
    $('.formPage:visible .RepeaterDiv')
        .find('.required')
        .each(function () {
            $('#Error' + this.id).addClass('hide')
            $(this).addClass('Rrequired')
            $(this).removeClass('required')
        })

    $('.formPage:visible')
        .find('.required:visible')
        .each(function (f, g) {
            var controltype = $(g).attr('controltype')
            var ControlId = g.id

            if (controltype == 'CheckBox') {
                var len = $('#' + ControlId).find('input:checked').length
                if (len == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else if (controltype == 'Radio') {
                if ($('#' + ControlId).find('input:checked').length == 0) {
                    valid = false
                    $('#Req' + ControlId).removeClass('hide')
                }
            } else if (controltype == 'Dropdown') {
                if ($('#' + ControlId).val() == '-1') {
                    valid = false
                    $('#controldiv' + ControlId)
                        .find("select[controltype ='Dropdown']")
                        .addClass('errorinputbox')
                    $('#Req' + ControlId).removeClass('hide')
                } else {
                    $('#controldiv' + ControlId)
                        .find("select[controltype ='Dropdown']")
                        .removeClass('errorinputbox')
                }
            } else {
                if (
                    $('#' + ControlId).prop('disabled') == false &&
                    ($('#' + ControlId).val() == undefined ||
                        $('#' + ControlId)
                            .val()
                            .trim() == '')
                ) {
                    valid = false
                    $('#controldiv' + ControlId)
                        .find("input[controltype ='Text']")
                        .addClass('errorinputbox')
                    $('#controldiv' + ControlId)
                        .find("textarea[controltype ='TextArea']")
                        .addClass('errorinputbox')
                    $('#controldiv' + ControlId)
                        .find("input[controltype ='DOB']")
                        .addClass('errorinputbox')
                    $('#Req' + ControlId).removeClass('hide')
                }
            }
        })

    $(".formPage:visible input[controltype='Text']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            if (len != 0) {
                var Min = parseInt($('#' + ControlId).attr('minlength'))
                var Max = parseInt($('#' + ControlId).attr('maxlength'))

                if (len < Min || (len > Max && Max > 0)) {
                    valid = false
                    $('#Error' + ControlId).removeClass('hide')
                    $('#Error' + ControlId).html(
                        'Minimum ' + Min + ' number of characters required.'
                    )
                    //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
                }
            }
        }
    )
    $(".formPage:visible input[controltype='Number']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var value = parseInt($('#' + ControlId).val())
            var Min = parseInt($('#' + ControlId).attr('minvalue'))
            var Max = parseInt($('#' + ControlId).attr('maxvalue'))

            if (value < Min || (value > Max && Max > Min)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Value should be between ' + Min + ' and ' + Max + '.'
                )
            }
        }
    )
    $(".formPage:visible input[controltype='Email']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = $('#' + ControlId).val().length
            if (len != 0) {
                var Min = parseInt($('#' + ControlId).attr('minlength'))
                var Max = parseInt($('#' + ControlId).attr('maxlength'))

                if (len < Min || (len > Max && Max > 0)) {
                    valid = false
                    $('#Error' + ControlId).removeClass('hide')
                    $('#Error' + ControlId).html(
                        'Minimum ' + Min + ' number of characters required.'
                    )
                    //$("#Error" + ControlId).html("Number of characters should be between " + Min + " and " + Max + ".");
                }
            }
        }
    )
    $(".formPage:visible div[controltype='CheckBox']:visible").each(
        function (f, g) {
            var ControlId = g.id
            var len = parseInt($('#' + ControlId).find('input:checked').length)
            var Min = parseInt($('#' + ControlId).attr('minlength'))
            var Max = parseInt($('#' + ControlId).attr('maxlength'))

            if (len < Min || (len > Max && Max > 0)) {
                valid = false
                $('#Error' + ControlId).removeClass('hide')
                $('#Error' + ControlId).html(
                    'Must select minimum ' +
                        Min +
                        ' and maximum ' +
                        Max +
                        ' options.'
                )
            }
        }
    )

    $('.formPage:visible .RepeaterDiv')
        .find('.Rrequired')
        .each(function () {
            $(this).addClass('required')
            $(this).removeClass('Rrequired')
        })

    if ($('.formPage:visible .ValidationError:visible').length > 0) {
        valid = false
    }

    if (valid == false) {
        if ($('.error-msg:visible').length > 0) {
            valid = false
            $('html, body').animate(
                {
                    scrollTop: $('.error-msg:visible:first').offset().top - 120,
                },
                500
            )
        } else if ($('.ValidationError:visible').length > 0) {
            valid = false
            $('html, body').animate(
                {
                    scrollTop:
                        $('.ValidationError:visible:first').offset().top - 120,
                },
                500
            )
        }
        ValidateGroupErrorMsg = 'Input boxes marked in red are required'
    } else {
        ValidateGroupErrorMsg = ''
    }

    if ($('#RepeaterNominee').is(':visible')) {
        //check if atleast one nominee is entered.
        if (valid) {
            let repeaterNomineeCtrl =
                '.formPage:visible #RepeaterTableRepeaterNominee'
            if ($(repeaterNomineeCtrl).find('tbody tr').length < 1) {
                valid = false
                ValidateGroupErrorMsg = 'Minimum one nominee is required'
            }
        }

        //Sum of nominee should be 100
        if (valid && $('#RepeaterTableRepeaterNominee').is(':visible')) {
            var dataPerRepeater = 0
            $('#RepeaterTableRepeaterNominee tbody tr')
                .find('td:eq(4)')
                .each(function (i, dataFirst) {
                    dataPerRepeater += Number($($(dataFirst)[0]).text())
                })
            if (dataPerRepeater < 100) {
                valid = false
                ValidateGroupErrorMsg = 'Sum of nominee should be 100 percent'
            }
        }
    }

    //if (valid) {
    //    PartialSave(idx, $(".pageDiv:visible")[0].id, $(".pageDiv:visible").attr("datastepid")[0], lastpage);
    //}

    if (
        valid &&
        $('#GrpFamilyDetails').is(':visible') &&
        $('#RepeaterFamilyHistory').is(':visible')
    ) {
        if ($('input[name=radioDrd_DiagnosedBefore60]:checked').val() == 'Y') {
            if (
                $('#RepeaterTableRepeaterFamilyHistory').find('tbody tr')
                    .length < 1
            ) {
                valid = false
                ValidateGroupErrorMsg = 'Kindly provide the Family History'
            }
        }
    }

    if (valid && $('#GrpBankDetails').is(':visible')) {
        valid = validateBankDetails()
    }
    return valid
}

async function validateBankDetails() {
    try {
        let isvalid = false
        let validDetails = await checkPennyDrop()

        if (validDetails == false) {
            await Swal.fire({
                text: 'Account details are not verified. You will have to upload a copy of Cancelled cheque/Bank Proof',
                icon: 'warning',
                width: '700px',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'I will upload document',
                cancelButtonText: 'Recheck bank details',
                customClass: {
                    confirmButton: 'swal-button-filled',
                    cancelButton: 'swal-button-bordered',
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    isvalid = true
                }
            })
        } else {
            hideLoader()
            await Swal.fire({
                icon: 'success',
                text: 'Account details are verified',
                showConfirmButton: false,
                timer: 2000,
                showClass: {
                    popup: 'animate__animated animate__fadeInDown',
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp',
                },
                customClass: {
                    title: 'fs-20',
                },
            })
            isvalid = true
        }
        return isvalid
    } catch (e) {
        hideLoader()
        SubmissionError(
            'Looks like there is an issue with your submission',
            'Unable to verify bank details'
        )
        return false
    }
}

async function checkPennyDrop() {
    showLoader()
    var isValid = false
    var _url = WebsiteUrl + 'ProposalForm/VerifyBankDetails'
    var obj = {}
    obj.appNo = $('#ApplicationNo').val()
    obj.accountNo = $('#Txt_PayerAccNumber').val()
    obj.ifscCode = $('#Txt_PayerBankIFSCCode').val()
    obj.accountHolder = $('#Txt_BankAccoutHolderName').val()

    await POSTRequest(_url, obj).then(function (data) {
        hideLoader()
        if (data.errorCode == 'SUCCESS') {
            isValid = true
        }
    })
    return isValid
}

const nextPageTab = async () => {
    if (await ValidateGroup()) {
        showLoader()
        let idx = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('page-idx')
        if (idx === '1' || idx === '2') $('.prevbutton').removeClass('hide')
        let lastpage = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('last-page')
        let pageId = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('pageid')
        let dataStep = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('datastepid')
        let stepGroup = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('stepgroup')

        await PartialSave(idx, pageId, dataStep, lastpage)
            .then((val) => {
                if (val.StatusCode == 200) {
                    var cattype = document.getElementById('HdnCategory').value
                    $('#displayTab ').show()
                    $('.formPage').removeClass('active show')
                    $($('.formPage')[idx]).addClass('active show')
                    $('#displayTab,#subTabs').find('li a').removeClass('active')
                    let presentDisplayTabLi = $('#displayTab').find(
                        `li[data-groupid=${stepGroup}]`
                    )
                    let presentSubTabLi = $('#subTabs').find(
                        `ul[data-groupid=${stepGroup}] li[data-stepid=${dataStep}]`
                    )
                    if ($(presentSubTabLi).next().length > 0) {
                        $(presentSubTabLi).find('a').addClass('completed')
                        $(presentDisplayTabLi).find('a').addClass('active')
                        $(presentSubTabLi).next().find('a').addClass('active')
                    } //last in subtab
                    else {
                        $(presentDisplayTabLi).find('a').addClass('completed')
                        $(presentDisplayTabLi)
                            .next()
                            .find('a')
                            .addClass('active')
                        $(presentSubTabLi).find('a').addClass('completed')
                        let presentUlTab = $('#subTabs').find(
                            `ul[data-groupid=${stepGroup}]`
                        )
                        $(presentUlTab).addClass('d-none')
                        $(presentUlTab).next().removeClass('d-none')
                        $(presentUlTab)
                            .next()
                            .find('li:first a')
                            .addClass('active')
                    }
                    if (idx === '1') $('#GrpAppointeeDetails').addClass('hide')
                    if (cattype == 'term' && idx == $('.formPage').length) {
                        //on last page
                        showSummaryPage()
                        hideLoader()
                        return false
                    }
                    $('html, body').animate(
                        {
                            scrollTop: 0,
                        },
                        'slow'
                    )
                } else {
                    hideLoader()
                    SubmissionError(
                        'Looks like there is an issue with your submission',
                        val.ErrorMsg
                    )
                }
                hideLoader()
            })
            .catch(function (err) {
                hideLoader()
                SubmissionError(
                    'Looks like there is an issue with your submission',
                    err.status + ' ' + err.statusText
                )
            })
    } else if (ValidateGroupErrorMsg != '') {
        showMsgBox({ type: 'error', msg: ValidateGroupErrorMsg })
    }
    showLoader()
    setTimeout(function () {
        // AutoAlign();
        hideLoader()
    }, 100)
}

const prevPageTab = () => {
    if ($('.formPage:visible').length > 1) {
        //on summary page
        backfromSummary()
    } else {
        let idx = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('page-idx')
        $('#nxtStep').removeClass('hide')
        if (idx === '2') $('.prevbutton').addClass('hide')
        let dataStep = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('datastepid')
        let stepGroup = $('.pageDiv:visible')
            .parents('.tab-pane.formPage')
            .attr('stepgroup')
        let presentDisplayTabLi = $('#displayTab').find(
            `li[data-groupid=${stepGroup}]`
        )
        let presentSubTabLi = $('#subTabs').find(
            `ul[data-groupid=${stepGroup}] li[data-stepid=${dataStep}]`
        )
        $('.formPage').removeClass('active show')
        $('.formPage[page-idx=' + (idx - 1) + ']').addClass('active show')
        $('#displayTab,#subTabs').find('li a').removeClass('active')

        $('#subTabs').find('ul').addClass('d-none')
        if ($(presentSubTabLi).prev().length > 0) {
            $(presentDisplayTabLi).find('a').addClass('active')
            $(presentSubTabLi).prev().find('a').addClass('active')
            $('#subTabs')
                .find(`ul[data-groupid=${stepGroup}]`)
                .removeClass('d-none')
        } //last in subtab
        else {
            $(presentDisplayTabLi).prev().find('a').addClass('active')
            let presentUlTab = $('#subTabs').find(
                `ul[data-groupid=${stepGroup}]`
            )
            $(presentUlTab).prev().removeClass('d-none')
            $(presentUlTab).prev().find('li:last a').addClass('active')
        }
        $('html, body').animate(
            {
                scrollTop: 0,
            },
            'slow'
        )
    }

    showLoader()
    setTimeout(function () {
        // AutoAlign();
        hideLoader()
    }, 100)
}

//end of Proposal binding section

var redirectToCust = () => {
    let msgID = '1'

    var object = new Object()
    object.MessageID = msgID

    $.ajax({
        type: 'POST',
        url: WebsiteUrl + 'Admin/Modal/SendMessage',
        data: JSON.stringify(object),
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        statusCode: {
            400: function (response) {
                console.log('ajax.statusCode: 404')
                redirectTo(
                    WebsiteUrl +
                        'Error/Exception?errorMessage=Bad request & errorCode=400',
                    0
                )
            },
        },
        success: function (resp) {
            showMsgBox({
                type: 'success',
                msg: 'Payment Link sent to customer',
            })
        },
        failure: function (err) {
            console.log(err)
            showMsgBox({
                type: 'error',
                msg: 'Failed to share link with customer. Please try again.',
            })
        },
    })
}

function APIRequest() {
    showLoader()
    var _url = WebsiteUrl + 'ProposalForm/PostPFData'
    var obj = {}
    obj.AppNo = $('#ApplicationNo').val()

    POSTRequest(_url, obj).then(function (data) {
        if (data.SaveProposalAPIStatus == 'Success' && data.OTPStatus == 'Y') {
            $('#ApplicationNo').val(data.ApplicationNo)
            $('.ProposalUser').addClass('hide')
            $('#OTPsection').removeClass('hide')
            hideLoader()
        } else {
            hideLoader()
            showMsgBox({
                type: 'error',
                msg: 'Something went wrong.Please try Again.',
            })
        }
    })
}

function submitPage() {
    showLoader()
    var _url = WebsiteUrl + 'ProposalForm/SubmitProposalFormData'
    var obj = {}
    obj.appNo = $('#ApplicationNo').val()
    POSTRequest(_url, obj)
        .then(function (data) {
            var returndata = JSON.parse(data)
            if ((returndata.StatusCode = 200)) {
                if (returndata.Responce.Status.toUpperCase() == 'SUCCESS') {
                    let redirectUrl = WebsiteUrl + 'ProposalForm/DocumentUpload'
                    if (getQdict('AppNo') != undefined) {
                        redirectUrl += '&AppNo=' + getQdict('AppNo')
                    }
                    if (getQdict('PA_Key') != undefined) {
                        redirectUrl += '&PA_Key=' + getQdict('PA_Key')
                    }
                    redirectUrl = redirectUrl.replace('&', '?')
                    redirectTo(redirectUrl, 0)
                } else if (returndata.Responce.ErrorLevel > 1) {
                    hideLoader()
                    SubmissionInfo('', returndata.Responce.ErrorMessage, 1)
                } else {
                    hideLoader()
                    SubmissionError(
                        'Looks like there is an issue with your submission',
                        returndata.Responce.ErrorMessage
                    )
                }
            } else {
                hideLoader()
                SubmissionError(
                    'Looks like there is an issue with your submission',
                    returndata.ErrorMsg
                )
            }
        })
        .catch(function (err) {
            hideLoader()
            SubmissionError(
                'Looks like there is an issue with your submission',
                err.status + ' ' + err.statusText
            )
        })
}

function prefillData() {
    $('.pincode').trigger('keyup')
    $('#Txt_PayerBankIFSCCode').trigger('blur')
    let biInput = JSON.parse($('#HdnProdPremData').val()) //Pick value from biInput wherever required in subsequent code
    $('#prodName').text(biInput['PR_NAME'])

    //Same Proposer Condition
    $('#controldivDrdIsProposerSame').addClass('hide') //Hiding the main div of Same Proposer CheckBox
    if (IsProposerSame == true) {
        $('#checkboxDrdIsProposerSame').trigger('click')
        //remove proposer option from Premium Payer
        $('#Drd_PremiumPaidBy option[value="P"]').remove()
    } else {
        $('#RepeaterNominee').hide()
    }
    //Hide smoke dropdown
    let smoking = biInput['LI_SMOKE']
    if (smoking || '')
        $('#Drd_SmokerFlagInsuredPerson').val(smoking == '1' ? 'Y' : 'N')
    else $('#Drd_SmokerFlagInsuredPerson').val('N')
    $('#controldivDrd_SmokerFlagInsuredPerson').addClass('hide')

    //Hide FATCA and NRI Questionnaire Group if Proposal type is not NRI
    let residencestatus = biInput['PR_ResidenceStatus']
    if (residencestatus == 'I')
        $(
            '#GrpNRIQuestionnaire,#GrpFATCAQuestion,#GrpNRIQuestionnairePH,#GrpFATCAQuestionPH'
        ).addClass('hide')
    if (IsProposerSame == false)
        $('#GrpNRIQuestionnaire,#GrpFATCAQuestion').addClass('hide')

    //Appointee Hide show on load
    appointeeHideShow()
    $('.pincode').trigger('blur')
    $('#Txt_PayerBankIFSCCode').trigger('blur')
}

function PinCodeApiCall(pin, source) {
    showLoader()
    var obj = {}
    obj.PinCode = pin
    POSTRequest(WebsiteUrl + 'ProposalForm/GetPinCodeDetails', obj)
        .then(function (response) {
            let result = JSON.parse(response)
            let stateCtrl = '',
                cityCtrl = ''
            switch (source) {
                case 'TxtPincode':
                    stateCtrl = '#DrdState'
                    cityCtrl = '#TxtCity'
                    break
                case 'TxtPincodePH':
                    stateCtrl = '#DrdStatePH'
                    cityCtrl = '#TxtCityPH'
                    break
                case 'TxtPPincode':
                    stateCtrl = '#DrdPState'
                    cityCtrl = '#TxtPCity'
                    break
                case 'TxtPPincodePH':
                    stateCtrl = '#DrdPStatePH'
                    cityCtrl = '#TxtPCityPH'
                    break
            }

            if (result.Error != null) {
                $('#Req' + source).html('Please enter valid Pincode.')
                $('#Req' + source).removeClass('hide')
                $('#' + source).addClass('errorinputbox')
                $('#' + source).val('')
            }

            if (result.state != '' && result.state != null) {
                $(stateCtrl).val(result.state).attr('disabled', '')
            } else {
                $(stateCtrl).prop('selectedIndex', 0)
            }

            if (result.district != '' && result.district != null) {
                $(cityCtrl).val(result.district).attr('disabled', '')
            } else {
                $(cityCtrl).val('')
            }

            $('#' + source)
                .trigger('change')
                .trigger('onfocus')
            $(stateCtrl).trigger('change').trigger('onfocus')
            $(cityCtrl).trigger('change').trigger('onfocus')

            hideLoader()
        })
        .catch(function (err) {
            hideLoader()
            showMsgBox({
                type: 'error',
                msg: 'Something went wrong unable to get pincode details',
            })
        })
}

function IfscApiCall(id) {
    showLoader()
    var obj = {}
    obj.IFSC = id
    POSTRequest(WebsiteUrl + 'ProposalForm/GetIfscDetails', obj)
        .then(function (data) {
            let response = JSON.parse(data)
            let ifsc_data = response.ifscPin
            let error = response.error
            if (error == null) {
                $('#Txt_BankAndBranchName')
                    .val(
                        ifsc_data.stringval3 + ' ' + ifsc_data.stringval4 || ''
                    )
                    .attr('disabled', '')
                $('#Txt_BankAndBranchName').attr('data-prefilled', 1)
            } else {
                $('#Txt_BankAndBranchName').removeAttr('disabled')
                $('#Txt_BankAndBranchName').val('')
                $('#Txt_PayerBankIFSCCode').removeAttr('data-prefilled')
                $('#Txt_PayerBankIFSCCode').addClass('errorinputbox')
                $('#Txt_PayerBankIFSCCode').val('')
                $('#ErrorTxt_PayerBankIFSCCode').html(
                    'Please enter valid IFSC Code.'
                )
                $('#ErrorTxt_PayerBankIFSCCode').removeClass('hide')
            }
            hideLoader()
        })
        .catch(function (err) {
            hideLoader()
            showMsgBox({
                type: 'error',
                msg: 'Something went wrong unable to get IFSC Code details',
            })
        })
}

function showSummaryPage() {
    // use classes hideOnSummary and showOnSummary for hide show on Summary, instead of individual handling it.
    for (i = 0; i < $('.formPage').length; i++) {
        $($('.formPage')[i])
            .addClass('active show')
            .css({
                border: '0px solid #ccc',
                padding: '20px',
                'border-radius': '5px',
            })
            .removeClass('noPadding')
        if ($($('.formPage')[i]).attr('hide-review') == 'true') {
            $($('.formPage')[i]).addClass('hide')
        }
        $($('.formPage')[i])
            .find('.card-header')
            .find('div')
            .removeAttr('data-toggle')
        $($('.formPage')[i]).find(':input').attr('placeholder', '')
        //To Hide Calendar
        $('.rightIcoCal').addClass('hideOnSummary')
        // To Hide Repeater Div if not filled
        $($('.formPage')[i])
            .find('.RepeaterDiv')
            .each(function (f, g) {
                var ControlId = g.id.replace('controldiv', '')
                if (
                    $('#controldiv' + ControlId)
                        .find('#RepeaterTable' + ControlId + ' tbody')
                        .find('tr').length <= 0
                ) {
                    $('#' + ControlId).addClass('hideOnSummary')
                }
            })
    }
    $('.alignCheckbox').each(function () {
        if ($(this).attr('disabled') === undefined) {
            $(this).addClass('disabledOnSummary')
        }
    })

    $('.disabledOnSummary').prop('disabled', true)
    $('.showOnSummary,.prevbutton').removeClass('hide')
    $('.hideOnSummary').addClass('hide')
    $('.matFormCtrl').css({
        'pointer-events': 'none',
        border: 'none',
        '-webkit-appearance': 'none',
        padding: '0',
        'box-shadow': 'none',
        'background-color': '#fff',
        overflow: 'hidden',
        resize: 'none',
    })
    $('.date-field-append').css('pointer-events', 'none')
    $('html, body').animate(
        {
            scrollTop: 0,
        },
        'slow'
    )

    if ($('table tr th:last').text() == 'Action') {
        $('table tr').find('th:last, td:last').addClass('hide')
    }
}

function retrieveJourney() {
    //continue the journey where user left off
    if (_.isEmpty(SavedInfo)) {
        $('#displayTab').find('li:first a').addClass('active')
        $('#subTabs').find('ul:first').removeClass('d-none')
        $('#subTabs').find('li:first a').addClass('active')
        $('#sortable').find('.tab-pane:first').addClass('active show')
    } else {
        let arr = _.uniq(_.pluck(SavedInfo, 'StepID'))
        let lastStepFilled = arr[arr.length - 1] //pick the last filled step
        let stepsArr = _.uniq(_.pluck(pageArr, 'StepID'))
        let totalSteps = stepsArr[stepsArr.length - 1]
        $('.formPage').removeClass('active show')
        $('#displayTab li a').removeClass('active')
        $('#subTabs ul').addClass('d-none')
        if (lastStepFilled == totalSteps) {
            //on last step, show summary
            $('#displayTab li a').addClass('completed')
            $('#subTabs li a').addClass('completed')
            showSummaryPage()
        } else {
            let stepGroup = $(`.tab-pane[datastepid=${lastStepFilled}]`).attr(
                'stepgroup'
            )
            let presentDisplayTabLi = $(
                `#displayTab li[data-groupid="${stepGroup}"]`
            )
            let presentSubTabLi = $('#subTabs').find(
                `ul[data-groupid=${stepGroup}] li[data-stepid=${lastStepFilled}]`
            )
            let presentUlTab = $('#subTabs').find(
                `ul[data-groupid=${stepGroup}]`
            )
            $(`.formPage[datastepid=${lastStepFilled}]`)
                .next(':first')
                .addClass('active show')
            $('.prevbutton').removeClass('hide')
            $(presentDisplayTabLi).prevAll().find('a').addClass('completed')
            $(presentUlTab).prevAll().find('li a').addClass('completed')
            if ($(presentSubTabLi).next().length > 0) {
                $(presentUlTab).removeClass('d-none')
                $(presentSubTabLi).find('a').addClass('completed')
                $(presentSubTabLi).next().find('a').addClass('active')
                $(presentDisplayTabLi).find('a').addClass('active')
            } //last in subtab
            else {
                $(presentDisplayTabLi).find('a').addClass('completed')
                $(presentDisplayTabLi).next().find('a').addClass('active')
                $(presentUlTab).find('li a').addClass('completed')
                $(presentUlTab).next().removeClass('d-none')
                $(presentUlTab).next().find('li:first a').addClass('active')
            }
        }
    }
}

function backfromSummary() {
    //show last page
    showLoader()
    $('.disabledOnSummary').prop('disabled', false)
    $('.alignCheckbox').removeClass('disabledOnSummary')
    $('.showOnSummary').addClass('hide')
    $('.hideOnSummary').removeClass('hide')
    $('.matFormCtrl').removeAttr('style')
    $('.formPage').removeClass('active show')
    $('.formPage:last').addClass('active show')
    $('#displayTab').find('li:last a').addClass('active')
    $('#subTabs').find('ul:last').removeClass('d-none')
    $('#subTabs').find('ul:last').find('li:last a').addClass('active')
    if ($('table tr th:last').text() == 'Action') {
        $('table tr').find('th:last, td:last').removeClass('hide')
    }
    $('.date-field-append').css('pointer-events', 'auto')
    $('html, body').animate(
        {
            scrollTop: 0,
        },
        'slow'
    )
    hideLoader()
}
