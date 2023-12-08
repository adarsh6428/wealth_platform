/* eslint-disable no-var */
var websiteUrl = window.location.origin + '/'
var AgeCount = 0
var CompanyID = $('#HdnCompanyId').val()
var arrParam = new Array()
var errcount = 0
var ProductId
var productIds = []
var OpData = []
var BiData = []
var BiMaster
var BiLoad = false
var selctedVal
var valfundStr
var hdRiderTr = false
var flag = false
var checkVal = false
var getModalval
var idFundname = ''
var modalFundname = ''
var modalMainArray = []
var Masters = []
var dynkeyInputName = ''
var dynkeyOutputName = ''
var riderMaster = []
var pptVal
var AnnualPremium = 0.0
var ModalPremium = 0.0
var LoadAnnPrems = 0.0
var SumAnnualPremium = 0.0
var SumModalPremium = 0.0
var SumLoadAnnPrems = 0.0
var SumAnnHealthPrem = 0.0
var SumModHealthPrem = 0.0
var last = 0
var sumAP = 0
var sumMP = 0
var sumTax = 0
var sumMPTax = 0
var getcategory
var isvalidClick
var BIPDF = []
var BIURL = ''
var LIName = ''
var prodname = ''
var SummaryData = []
var childCount = 1
var $root = $('html, body')
var isProdSel = false
var idControl
var ParentProductID
var transId = ''
var reverseCalFlag = false
var temp
var NRI_GST_WAIVER
$(document).ready(function () {
    $('#saveCallBackModal.modal').on('hidden.bs.modal', function () {
        window.location = websiteUrl + 'SIS/homepage.aspx'
    })
    $('input').attr('autocomplete', 'off')
    var name = new URLSearchParams(window.location.search).get('Name')
    $('#NameId').val(name)
    let params = new URLSearchParams(location.search)
    params.delete('Name')
    history.replaceState(null, '', '?' + params + location.hash)
    //var newURL = location.href.split("?")[0];
    //window.history.pushState('object', document.title, newURL);
    $('#submitcheck').prop('checked', true)
    //update title on mobile view
    if (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent)
    ) {
        $('.div2:parent').each(function () {
            $(this).insertBefore($(this).prev('.div1'))
        })
    }
    $('iframe[src*="https://www.youtube.com/embed/"]').addClass(
        'youtube-iframe'
    )
    $('.proceedBtn').click(function () {
        // changes the iframe src to prevent playback or stop the video playback in our case
        $('.youtube-iframe').each(function (index) {
            $(this).attr('src', $(this).attr('src'))
            return false
        })

        //click function
    })

    $('.proceedBar').on('click', function (e) {
        //update progress
        var step = $(e.target).data('step')
        if (step == NaN) {
            step = 1
        }
        step == 1
            ? $('.progress-bar').css({ width: '37%' })
            : step == 2
              ? $('.progress-bar').css({ width: '48%' })
              : step == 3
                ? $('.progress-bar').css({ width: '62%' })
                : ''

        //   var percent = (parseInt(step) / 4) * 100;
        //var p = $("#progressText_" + step);
        //var position = p.position();
        //var percent = position.left / 100 * 10 - 7
        //$('.progress-bar').css({ width: percent + '%' });
        //$('.progress-bar').text("Step " + step + " of 2");
        //e.relatedTarget // previous tab
    })

    $('[data-toggle="tooltip"]').tooltip()

    //jQuery time
    var current_fs, next_fs, previous_fs //fieldsets
    var left, opacity, scale //fieldset properties which we will animate
    var animating //flag to prevent quick multi-click glitches

    $('.next').click(function () {
        if (animating) return false
        animating = true

        current_fs = $(this).parent()
        next_fs = $(this).parent().next()

        //activate next step on progressbar using the index of next_fs
        $('#progressbar li').eq($('fieldset').index(next_fs)).addClass('active')

        //show the next fieldset
        next_fs.show()
        //hide the current fieldset with style
        current_fs.animate(
            { opacity: 0 },
            {
                step: function (now, mx) {
                    //as the opacity of current_fs reduces to 0 - stored in "now"
                    //1. scale current_fs down to 80%
                    scale = 1 - (1 - now) * 0.2
                    //2. bring next_fs from the right(50%)
                    left = now * 50 + '%'
                    //3. increase opacity of next_fs to 1 as it moves in
                    opacity = 1 - now
                    current_fs.css({ transform: 'scale(' + scale + ')' })
                    next_fs.css({ left: left, opacity: opacity })
                },
                duration: 800,
                complete: function () {
                    current_fs.hide()
                    animating = false
                },
                //this comes from the custom easing plugin
                easing: 'easeInOutBack',
            }
        )
    })

    $('.previous').click(function () {
        if (animating) return false
        animating = true

        current_fs = $(this).parent()
        previous_fs = $(this).parent().prev()

        //de-activate current step on progressbar
        $('#progressbar li')
            .eq($('fieldset').index(current_fs))
            .removeClass('active')

        //show the previous fieldset
        previous_fs.show()
        //hide the current fieldset with style
        current_fs.animate(
            { opacity: 0 },
            {
                step: function (now, mx) {
                    //as the opacity of current_fs reduces to 0 - stored in "now"
                    //1. scale previous_fs from 80% to 100%
                    scale = 0.8 + (1 - now) * 0.2
                    //2. take current_fs to the right(50%) - from 0%
                    left = (1 - now) * 50 + '%'
                    //3. increase opacity of previous_fs to 1 as it moves in
                    opacity = 1 - now
                    current_fs.css({ left: left })
                    previous_fs.css({
                        transform: 'scale(' + scale + ')',
                        opacity: opacity,
                    })
                },
                duration: 800,
                complete: function () {
                    current_fs.hide()
                    animating = false
                },
                //this comes from the custom easing plugin
                easing: 'easeInOutBack',
            }
        )
    })

    $('.submit').click(function () {
        return false
    })

    $('body').on('focus', '.dynDOB', function () {
        if (
            $(this).attr('id') == 'txtOption3' &&
            $('#hdProductid').val() == '12062'
        ) {
            $('#txtOption3').datepicker({
                maxViewMode: 0,
                format: 'dd/mm',
                //endDate: "today",
                //startView: 2,
                changeYear: false,
                autoclose: true,
            })
            //$(".switch").css("pointer-events", "none");
            //setTimeout(function ()
            //{
            //    $('.table-condensed tr:first .switch').text('');
            //    var month = $('.table-condensed tr:first .switch').text().split(' ')[0];
            //    $('.table-condensed tr:first .switch').text(month);
            //}, 500);
        } else if (
            $(this).attr('id') == 'dynANNUITY_START_DATE' &&
            ParentProductID == 12059
        ) {
            $('#dynANNUITY_START_DATE').datepicker({
                format: 'dd-mm-yyyy',
                startDate: 'today',
                // endDate: "today",
                startView: 2,
                ignoreReadonly: true,
                allowInputToggle: true,
                todayHighlight: true,
                autoclose: true,
            })
            $('.icon-arrow-left').addClass('fa')
            $('.icon-arrow-right').addClass('fa')
        } else {
            $(this).datepicker({
                format: 'dd-mm-yyyy',
                endDate: 'today',
                startView: 2,
                ignoreReadonly: true,
                allowInputToggle: true,
                autoclose: true,
            })
        }
        $('.icon-arrow-left').addClass('fa')
        $('.icon-arrow-right').addClass('fa')
    })

    $('#txtAge').on('keypress keyup', function (event) {
        //$("#lblLI_ENTRY_AGE").text(calculateAge($('#txtAge').val()) + ' years');
        var value = $(this).val()
        if (event.keyCode != '8') {
            if (value.length == 2) $(this).val(value + '-')
            else if (value.length == 5) $(this).val(value + '-')
        }
    })
    $('#txtAge').change(function () {
        $('#lblLI_ENTRY_AGE').text(calculateAge($('#txtAge').val()) + ' years')
    })

    $('#txtProposerDOB').on('keypress keyup', function (event) {
        // $("#lblProposerAge").text(calculateAge($('#txtProposerDOB').val()) + ' years');
        var value = $(this).val()
        if (event.keyCode != '8') {
            if (value.length == 2) $(this).val(value + '-')
            else if (value.length == 5) $(this).val(value + '-')
        }
    })

    $('#txtProposerDOB').change(function () {
        $('#lblProposerAge').text(
            calculateAge($('#txtProposerDOB').val()) + ' years'
        )
    })

    if (
        window.location.href.toLowerCase().indexOf('/sis/callbackform.aspx') >
        -1
    ) {
        LoadCityForCallBackForm()
    }

    if ($.trim($('#hdProductid').val()) !== '') {
        getCategoryData($('#hdProductid').val())
    }

    $(function () {
        $('#ddlPROPOSER_GENDER').change(function () {
            if (ParentProductID == 12057) {
                if ($('#ddlOpt0').val() == 2 && $('#ddlOpt2').is(':disabled')) {
                    let ProGender =
                        $('input[name="chkGender"]:checked')
                            .next()
                            .find('span:eq(1)')
                            .text() == 'Male'
                            ? 9
                            : $('input[name="chkGender"]:checked')
                                    .next()
                                    .find('span:eq(1)')
                                    .text() == 'Female'
                              ? 10
                              : $('input[name="chkGender"]:checked')
                                      .next()
                                      .find('span:eq(1)')
                                      .text() == 'Third Gender'
                                ? 11
                                : ''
                    $('#ddlOpt2')
                        .find("option[value='" + ProGender + "']")
                        .attr('selected', 'selected')
                        .trigger('change')
                }
            }
        })
    })
    $(function () {
        $('#txtProposerDOB').change(function () {
            if (ParentProductID == 12057) {
                if (
                    $('#ddlOpt0').val() == 2 &&
                    $('#txtOption3').is(':disabled')
                ) {
                    let PROPOSER_DOB = moment(
                        $('#txtProposerDOB').val(),
                        'DD-MM-YYYY'
                    ).format('DD MMM YYYY')
                    $('#txtOption3').val(PROPOSER_DOB).trigger('change')
                }
            }
        })
    })
    $(function () {
        $('#txtProposerfullName').change(function () {
            if (ParentProductID == 12057) {
                if (
                    $('#ddlOpt0').val() == 2 &&
                    $('#txtOption1').is(':disabled')
                ) {
                    let PROPOSER_NAME = $('#txtProposerfullName').val()
                    $('#txtOption1').val(PROPOSER_NAME)
                }
            }
        })
    })

    $('#txtSA').on('keyup', function (event) {
        $('#txtSA').val($('#txtSA').val().split(',').join(''))
        $('#sidelblSA').html(Number($('#txtSA').val()))
        var num = Number($('#txtSA').val())
        $('#wtxtSA').html(number2text(num))

        var getSAval = Number($('#txtSA').val()).toLocaleString('en-IN')
        if (Number($('#txtSA').val()) % 1 != 0) {
            $('#txtSA').val(Number($('#txtSA').val()).split('.')[0])
        } else {
            $('#txtSA').val(getSAval)
        }
    })

    $('#txtAP').on('keyup change', function (event) {
        $('#txtAP').val($('#txtAP').val().split(',').join(''))
        $('#sidelblAP').html(Number($('#txtAP').val()))
        var num = Number($('#txtAP').val())
        $('#wtxtAP').html(number2text(num))
        var getAPval = Number($('#txtAP').val()).toLocaleString('en-IN')
        $('#txtAP').val(getAPval)
        $('#AnnualInput').html(getAPval)
    })

    $('#txtMP').on('keyup change', function (event) {
        $('#txtMP').val($('#txtMP').val().split(',').join(''))
        $('#sidelblMP').html(Number($('#txtMP').val()))
        var num = Number($('#txtMP').val())
        $('#wtxtMP').html(number2text(num))
        var getMPval = Number($('#txtMP').val()).toLocaleString('en-IN')
        $('#txtMP').val(getMPval)
        $('#ModalInput').html(getMPval)
    })
})

function numbertoStr(value) {
    $('#dyn' + value).val(
        $('#dyn' + value)
            .val()
            .split(',')
            .join('')
    )
    var num = Number($('#dyn' + value).val())
    $('#wtxt' + value).html(number2text(num))
    var getMPval = Number($('#dyn' + value).val()).toLocaleString('en-IN')
    $('#dyn' + value).val(getMPval)
}

// Number To Text Format
function number2text(value) {
    var fraction = Math.round(frac(value) * 100)
    var f_text = ''

    if (fraction > 0) {
        f_text = 'AND ' + convert_number(fraction) + ' Paise'
    }

    return convert_number(value) + ' Rupee ' + f_text + ' Only'
}

// Check Factorial
function frac(f) {
    return f % 1
}

// Covert Number into Range Format
function convert_number(number) {
    if (number < 0 || number > 1000000000) {
        return 'NUMBER OUT OF RANGE!'
    }
    var Gn = Math.floor(number / 10000000) /* Crore */
    number -= Gn * 10000000
    var kn = Math.floor(number / 100000) /* lakhs */
    number -= kn * 100000
    var Hn = Math.floor(number / 1000) /* thousand */
    number -= Hn * 1000
    var Dn = Math.floor(number / 100) /* Tens (deca) */
    number = number % 100 /* Ones */
    var tn = Math.floor(number / 10)
    var one = Math.floor(number % 10)
    var res = ''

    if (Gn > 0) {
        res += convert_number(Gn) + ' Crore'
    }
    if (kn > 0) {
        res += (res == '' ? '' : ' ') + convert_number(kn) + ' Lakh'
    }
    if (Hn > 0) {
        res += (res == '' ? '' : ' ') + convert_number(Hn) + ' Thousand'
    }

    if (Dn) {
        res += (res == '' ? '' : ' ') + convert_number(Dn) + ' Hundred'
    }

    var ones = Array(
        '',
        'One',
        'Two',
        'Three',
        'Four',
        'Five',
        'Six',
        'Seven',
        'Eight',
        'Nine',
        'Ten',
        'Eleven',
        'Twelve',
        'Thirteen',
        'Fourteen',
        'Fifteen',
        'Sixteen',
        'Seventeen',
        'Eighteen',
        'Nineteen'
    )
    var tens = Array(
        '',
        '',
        'Twenty',
        'Thirty',
        'Fourty',
        'Fifty',
        'Sixty',
        'Seventy',
        'Eighty',
        'Ninety'
    )

    if (tn > 0 || one > 0) {
        if (!(res == '')) {
            res += ' And '
        }
        if (tn < 2) {
            res += ones[tn * 10 + one]
        } else {
            res += tens[tn]
            if (one > 0) {
                res += '-' + ones[one]
            }
        }
    }

    if (res == '') {
        res = 'Zero'
    }
    return res
}

// Calculate Age by sending Birthdate
function calculateAge(birthday) {
    // birthday is a date
    var birthDay = birthday
    var DOB
    if (birthday.indexOf('/') != -1) {
        var date = birthday.split('/')[0]
        var month = birthday.split('/')[1]
        var year = birthday.split('/')[2]
        var dateStr = month + '/' + date + '/' + year
        DOB = new Date(dateStr)
    } else if (birthday.indexOf('-') != -1) {
        var date = birthday.split('-')[0]
        var month = birthday.split('-')[1]
        var year = birthday.split('-')[2]
        var dateStr = month + '/' + date + '/' + year
        DOB = new Date(dateStr)
    } else {
        DOB = new Date(birthDay)
    }
    var today = new Date()
    if (DOB.getMonth() == today.getMonth()) {
        if (DOB.getDate() > today.getDate())
            return today.getYear() - DOB.getYear() - 1
        return today.getYear() - DOB.getYear()
    } else if (DOB.getMonth() > today.getMonth()) {
        return today.getYear() - DOB.getYear() - 1
    } else return today.getYear() - DOB.getYear()
}

// Calculate Age in decimal format
function calculateAgeDecimal(birthday) {
    // birthday is a date
    var birthDay = birthday
    var DOB
    if (birthday.indexOf('/') != -1) {
        var date = birthday.split('/')[0]
        var month = birthday.split('/')[1]
        var year = birthday.split('/')[2]
        var dateStr = month + '/' + date + '/' + year
        DOB = new Date(dateStr)
    } else if (birthday.indexOf('-') != -1) {
        var date = birthday.split('-')[0]
        var month = birthday.split('-')[1]
        var year = birthday.split('-')[2]
        var dateStr = month + '/' + date + '/' + year
        DOB = new Date(dateStr)
    } else {
        DOB = new Date(birthDay)
    }

    var today = new Date()
    var Year = 0,
        Month = today.getYear() > DOB.getYear() ? 12 : 0

    if (today.getMonth() < DOB.getMonth())
        Year = today.getYear() - DOB.getYear() - 1
    else if (today.getMonth() > DOB.getMonth())
        Year = today.getYear() - DOB.getYear()
    else if (
        today.getMonth() == DOB.getMonth() &&
        today.getDate() >= DOB.getDate()
    )
        Year = today.getYear() - DOB.getYear()
    else Year = today.getYear() - DOB.getYear() - 1

    if (Year <= 0) {
        if (today.getDate() < DOB.getDate())
            Month = Month + today.getMonth() - DOB.getMonth() - 1
        else Month = Month + today.getMonth() - DOB.getMonth()

        return Math.round((Month / 12) * 100) / 100
    } else return Year
}
function ChangeDate(ControlId) {
    var s = this.id
    idControl = ControlId
    $('#lbl' + ControlId).html(calculateAge($('#' + ControlId).val()))
    //if (ParentProductID == 12023) {
    //    SpouseUW();
    //}
}

function showLoader() {
    document.body.style.overflow = 'hidden'
    var loaderDiv = document.createElement('div')
    loaderDiv.className = 'loader-wrapper'
    document.body.appendChild(loaderDiv)

    var innerLoaderDiv = document.createElement('div')
    innerLoaderDiv.className = 'loader-section'
    innerLoaderDiv.innerHTML =
        '<div class="spinner"><div class="dot1"></div><div class="dot2"></div><div class="dot3"></div></div>'
    loaderDiv.appendChild(innerLoaderDiv)
}

function hideLoader() {
    $('.loader-wrapper').hide()
    document.body.removeAttribute('style')
}

var prodIdInfo
var ProductId
var propAge
var propGender
var accDeathBR, serIllR, criIllR, accDisabBenR
var captchaWidgetId
function nextView(viewCount, evt) {
    $('.main-content .required').removeClass('errorinputbox')
    if (viewCount == 1) {
        $('#homePage_1').addClass('hide')
        $('#homePage_2').removeClass('hide')
        $('#progressSec').removeClass('hide')
        $('#leftArrowProdInfo').addClass('hide')
        getCategoryData()
        $('#activeNo').text('1')
        $('#drdSelectPlan').attr('disabled', 'disabled')

        //update title on mobile view
        if (
            /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                navigator.userAgent
            )
        ) {
            $('#progressText_1').removeClass('hide')
            $('#progressText_2').addClass('hide')
            $('#progressText_3').addClass('hide')
        }

        dataLayer.push({
            event: 'PNB-benefitIllustrator-homepage-proceed',

            category: 'PNB Benefit Illustrator',

            action: 'Proceed',

            label: 'Landing page',
        })
    } else if (viewCount == 2) {
        getActiveCatID()
        $('#slick-slider').slick('refresh')
        $('#homePage_1').addClass('hide')
        $('#homePage_2').addClass('hide')
        $('#homePage_3').removeClass('hide')
        $('.slick-slider').slick('refresh')
        $('#leftArrowProdInfo').addClass('hide')
        $('#activeNo').text('2')
        $('#drdSelectPlan').attr('disabled', 'disabled')

        //update title on mobile view
        if (
            /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                navigator.userAgent
            )
        ) {
            $('#progressText_2').removeClass('hide')
            $('#progressText_1').addClass('hide')
            $('#progressText_3').addClass('hide')
        }
    } else if (viewCount == 3) {
        if ($('.activeCheckClr:visible').length > 0) {
            $('#homePage_1').addClass('hide')
            $('#homePage_2').addClass('hide')
            $('#homePage_3').addClass('hide')
            $('#inputSection, #basicInfoSec, #preArrowBasicInfo').removeClass(
                'hide'
            )
            $('#leftArrowProdInfo').addClass('hide')
            $('#activeNo').text('3')
            var ProductId = $('.productNameBox.activeDiv')
                .find('.prodId')
                .map(function () {
                    return this.id ? this.id : null
                })
                .get()[0] //$('.activeDiv').find('.prodId').attr('id')
            $('#hdProductid').val(ProductId)
            $('#drdSelectPlan').removeAttr('disabled')

            //update title on mobile view
            if (
                /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                    navigator.userAgeopnt
                )
            ) {
                $('#progressText_3').removeClass('hide')
                $('#progressText_1').addClass('hide')
                $('#progressText_2').addClass('hide')
            }

            if (
                $("#drdSelectPlan > option[value='" + ProductId + "']").length >
                0
            ) {
                $('#drdSelectPlan > option:selected').removeAttr('selected')
                $("#drdSelectPlan > option[value='" + ProductId + "']").attr(
                    'selected',
                    'selected'
                )
            }
            //$('#drdSelectPlan').text($('#sliderData .activeDiv .prodId:first ').text());
            //$('#hdProductName').val($('#sliderData .activeDiv .prodId:first ').text());
            $('#hdProductName').val($('#drdSelectPlan option:selected').text())
            dataLayer.push({
                event: 'PNB-benefitIllustrator-planSelection-planType',

                SolutionSelected: solnname.SolutionName,

                planType: planType,

                planName: $('#drdSelectPlan option:selected').text(),

                category: 'PNB Benefit Illustrator',

                action: 'Proceed to fill basic details',

                label: 'Plan Type and Plan Name',
            })
            //prodIdInfo = $('#sliderData .activeDiv .prodId:first ').attr('id')
            //$('#hdProductid').val(prodIdInfo);
            $('#divError').html('')
            $('.rdErr').html('')
            if (ProductId.startsWith('800')) {
                localStorage['SolutionSelectedCombi'] = solnname.SolutionName
                localStorage['PlanTypeCombi'] = planType
                window.location =
                    websiteUrl +
                    'SIS/solutionviewer.aspx?solid=' +
                    ProductId +
                    '&circleId=' +
                    circleOfLifeSol +
                    ''
            }
            //if (ProductId == "80002") {
            //    localStorage["SolutionSelectedCombi"] = solnname.SolutionName;
            //    localStorage["PlanTypeCombi"] = planType;
            //    window.location = websiteUrl + 'SIS/solutionviewer.aspx?solid=80002&circleId=' + circleOfLifeSol + '';
            //}
            GetSummaryData()
            FetchOptions()
        } else if ($.trim($('#hdProductid').val()) !== '') {
            $('#homePage_1').addClass('hide')
            $('#homePage_2').addClass('hide')
            $('#homePage_3').addClass('hide')
            $('#inputSection, #basicInfoSec, #preArrowBasicInfo').removeClass(
                'hide'
            )
            $('#leftArrowProdInfo').addClass('hide')
            $('#activeNo').text('3')
            var ProductId = $('#hdProductid').val()
            $('#drdSelectPlan').removeAttr('disabled')

            //update title on mobile view
            if (
                /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                    navigator.userAgent
                )
            ) {
                $('#progressText_3').removeClass('hide')
                $('#progressText_1').addClass('hide')
                $('#progressText_2').addClass('hide')
            }

            if (
                $("#drdSelectPlan > option[value='" + ProductId + "']").length >
                0
            ) {
                $('#drdSelectPlan > option:selected').removeAttr('selected')
                $("#drdSelectPlan > option[value='" + ProductId + "']").prop(
                    'selected',
                    true
                )
            }

            //$('#hdProductName').val($('#sliderData .activeDiv .prodId:first ').text());
            $('#hdProductName').val($('#drdSelectPlan option:selected').text())
            $('#divError').html('')
            $('.rdErr').html('')
            GetSummaryData()
            FetchOptions()
        } else {
            alert('Please select plan')
        }
        //$('#ddlPT').change();
    } else if (viewCount == 4) {
        $('#drdSelectPlan').attr('disabled', 'disabled')

        $('#ddlOpt1').blur(function () {
            if (
                this.value == '22' &&
                $('input[name="yesNotoggle"]:checked').val() == 'Yes' &&
                $('#ddlOpt1').is(':visible')
            ) {
                alert('Proposer details required')
                $('#ddlOpt1').val('-1')
                prevView(4)
            }
        })
        if (checkvalueisempty()) {
            //var sitekey = $("#hdSecKey").val();
            //document.getElementById('ReCaptchaContainer').style.visibility = 'visible';
            //if (captchaWidgetId == null || captchaWidgetId == undefined) {
            //    captchaWidgetId = grecaptcha.render('ReCaptchaContainer', {
            //        'sitekey': sitekey
            //    });
            //}
            //else {
            //    grecaptcha.reset(captchaWidgetId);
            //}
            //if ($('input[name="chkGender"]:checked').val() == undefined) {
            //    $('input[name="chkGender"]').parent().parent().addClass('errorinputbox')
            //    alert('Please select mandatory field');
            //    return false;
            //} else {
            //    $('input[name="chkGender"]').parent().parent().removeClass("errorinputbox");
            //}
            //if ($('input[name="yesNotoggle"]:checked').val() == 'No') {
            //    if ($('input[name="chkGenderProposer"]:checked').val() == undefined) {
            //        $('input[name="chkGenderProposer"]').parent().parent().addClass('errorinputbox')
            //        alert('Please select mandatory field');
            //        return false;
            //    }
            //} else {
            //    $('input[name="chkGenderProposer"]').parent().parent().removeClass("errorinputbox");
            //}
            $('#homePage_1').addClass('hide')
            $('#homePage_2').addClass('hide')
            $('#homePage_3').addClass('hide')
            $('#preArrowBasicInfo').addClass('hide')
            $('#basicInfoSec').addClass('hide')
            $('#ProdInfoSection').removeClass('hide')
            $('#leftArrowProdInfo').removeClass('hide')
            $('#progressbar li.active').next().addClass('active')
            var ProductId = $('#hdProductid').val()
            if (ParentProductID == 12065) {
                propAge = $('#lblLI_ENTRY_AGE')
                    .text()
                    .replace('years', '')
                    .trim()
                if (propAge > 25) {
                    $('#ddlOpt1 option[value=22]').hide()
                    $('#ddlOpt1').trigger('change')
                } else {
                    $('#ddlOpt1 option[value=22]').show()
                    $('#ddlOpt1').trigger('change')
                }
            }

            if (
                Masters != null &&
                Masters.length > 0 &&
                Masters[0] != null &&
                Masters[0].RiderDetails != null &&
                Masters[0].RiderDetails.length > 0
            ) {
                $('#ProdInfoSection .proceedBar').text('PROCEED TO RIDERS')
            } else {
                $('#ProdInfoSection .proceedBar').text(
                    'Generate Benefit Illustration'
                )
            }
            $('#drdSelectPlan').removeAttr('disabled')
        }
        if ($('input[name="yesNotoggle"]:checked').val() == 'Yes') {
            propAge = $('#lblLI_ENTRY_AGE').text().replace('years', '').trim()
            propGender = $('input[name="chkGender"]:checked')
                .next()
                .find('span:eq(1)')
                .text()
        } else {
            propAge = $('#lblProposerAge').text().replace('years', '').trim()
            propGender = $('input[name="chkGenderProposer"]:checked')
                .next()
                .find('span:eq(1)')
                .text()
        }
        temp = solnname
        if (temp == undefined) {
        } else {
            dataLayer.push({
                event: 'PNB-benefitIllustrator-personalDetails-proceed',

                SolutionSelected: solnname.SolutionName,

                planType: planType,

                planName: $('#drdSelectPlan option:selected').text(),

                assuredGender: $('input[name="chkGender"]:checked')
                    .next()
                    .find('span:eq(1)')
                    .text(),

                assuredAge: $('#lblLI_ENTRY_AGE')
                    .text()
                    .replace('years', '')
                    .trim(),

                proposerGender: propGender,

                proposerAge: propAge,

                category: 'PNB Benefit Illustrator',

                action: 'Proceed to product information',

                label: 'Personal Details',
            })
        }
        //$('#ddlPT').change();
        $('[data-bs-toggle="tooltip"]').tooltip()
    } else if (viewCount == 5) {
        $('#drdSelectPlan').attr('disabled', 'disabled')
        $('#divErrorCaptcha').addClass('hide')

        if (checkvalueisempty(5)) {
            if (Masters[0].RiderDetails.length > 0) {
                $('#homePage_1').addClass('hide')
                $('#homePage_2').addClass('hide')
                $('#homePage_3').addClass('hide')
                $(
                    '#preArrowBasicInfo, #leftArrowProdInfo,#benefitSection'
                ).addClass('hide')
                $('#basicInfoSec, #ProdInfoSection').addClass('hide')
                $('#riderSection').removeClass('hide')
                $('#leftArrowModeInfo').removeClass('hide')
                $('.riderParentDiv')
                    .find('.form-control')
                    .removeClass('required errBox')
                $('#progressbar li.active').next().addClass('active')
            } else {
                nextView(6)
            }
        }
    } else if (viewCount == 6) {
        $('#drdSelectPlan').attr('disabled', 'disabled')
        $('.progress-bar').css('width', '100%')
        var val = $('#txtCaptcha').val()
        Validate(0, evt)
        temp = solnname
        if (temp == undefined) {
        } else {
            dataLayer.push({
                event: 'PNB-benefitIllustrator-ridersInformation-proceed',

                SolutionSelected: solnname.SolutionName,

                planType: planType,

                planName: $('#drdSelectPlan option:selected').text(),

                assuredGender: $('input[name="chkGender"]:checked')
                    .next()
                    .find('span:eq(1)')
                    .text(),

                assuredAge: $('#lblLI_ENTRY_AGE')
                    .text()
                    .replace('years', '')
                    .trim(),

                proposerGender: propGender,

                proposerAge: propAge,

                PNBMetLifeAccidentalDeathBenefitRiderPlus: accDeathBR,

                PNBMetLifeSeriousIllnessRider: serIllR,

                PNBMetLifeCriticalIllnessRider: criIllR,

                PNBMetLifeAccidentalDisabilityBenefitRider: accDisabBenR,

                category: 'PNB Benefit Illustrator',

                action: 'Generate Benefit Illustration',

                label: 'Riders Information',
            })
        }
        $('.riderErrMsg').empty()
    } else if (viewCount == 7) {
        $('#drdSelectPlan').attr('disabled', 'disabled')
        temp = solnname
        if (temp == undefined) {
        } else {
            dataLayer.push({
                event: 'PNB-benefitIllustrator-downloadBI',

                SolutionSelected: solnname.SolutionName,

                planType: planType,

                planName: $('#drdSelectPlan option:selected').text(),

                assuredGender: $('input[name="chkGender"]:checked')
                    .next()
                    .find('span:eq(1)')
                    .text(),

                assuredAge: $('#lblLI_ENTRY_AGE')
                    .text()
                    .replace('years', '')
                    .trim(),

                proposerGender: propGender,

                proposerAge: propAge,

                PNBMetLifeAccidentalDeathBenefitRiderPlus: accDeathBR,

                PNBMetLifeSeriousIllnessRider: serIllR,

                PNBMetLifeCriticalIllnessRider: criIllR,

                PNBMetLifeAccidentalDisabilityBenefitRider: accDisabBenR,

                category: 'PNB Benefit Illustrator',

                action: 'Download BI',

                label: 'Benefit Summary',
            })
        }
        //$('#btnDownloadPDF').trigger('click');

        // disable BI for 12079 changes for production only
        if ($('#hdProductid').val() == 12079) {
            $('#DownloadBI').prop('disabled', true)
        } else {
            $('#btnDownloadPDF').trigger('click')
        }
    }
}

// Clear Validation
function ClearValidation() {
    //$('[data-toggle="tooltip"]').tooltip('destroy');
    $.each($('#form1 :input'), function () {
        $(this).removeClass('errorinputbox')
        $(this).removeClass('errorInput')
        $(this).removeAttr('title')
        $(this).removeAttr('data-toggle')
        $(this).removeAttr('data-original-title')
    })

    $('#riderandbi').html(
        '<tr><td colspan="5" style="text-align:center;">No Record Found</td></tr>'
    )
    $('#divError').html('')
    $('.rdErr').html('')
}

function checkvalueisempty(viewVal) {
    if (
        $('input[name="chkGender"]:checked').val() == undefined &&
        $('#txtAge').val() == ''
    ) {
        $('input[name="chkGender"]')
            .parent()
            .parent()
            .find('label')
            .addClass('errBox')
        $('#txtAge').parent().find('input').addClass('errBox')
        return false
    } else {
        $('input[name="chkGender"]')
            .parent()
            .parent()
            .find('label')
            .removeClass('errBox')
        $('#txtAge').parent().find('input').removeClass('errBox')
    }
    if ($('input[name="chkGender"]:checked').val() == undefined) {
        $('input[name="chkGender"]')
            .parent()
            .parent()
            .find('label')
            .addClass('errBox')
        //alert('Please select gender');
        return false
    } else {
        $('input[name="chkGender"]')
            .parent()
            .parent()
            .find('label')
            .removeClass('errBox')
    }
    if ($('#txtAge').val() == '') {
        $('#txtAge').parent().find('input').addClass('errBox')
        //alert('Please select date of birth');
        return false
    } else {
        $('#txtAge').parent().find('input').removeClass('errBox')
    }
    if ($('input[name="yesNotoggle"]:checked').val() == 'No') {
        if ($('#txtProposerfullName').val() == '') {
            $('#txtProposerfullName').addClass('errBox')
            /*alert('Please fill proposer name');*/
            return false
        } else {
            $('#txtProposerfullName').removeClass('errBox')
        }
        if ($('input[name="chkGenderProposer"]:checked').val() == undefined) {
            $('input[name="chkGenderProposer"]')
                .parent()
                .parent()
                .find('label')
                .addClass('errBox')
            /*alert('Please select proposer gender');*/
            return false
        } else {
            $('input[name="chkGenderProposer"]')
                .parent()
                .parent()
                .find('label')
                .removeClass('errBox')
        }

        if ($('#txtProposerDOB').val() == '') {
            $('#txtProposerDOB').addClass('errBox')
            /*alert('Please select proposer date of birth');*/
            return false
        } else {
            $('#txtProposerDOB').removeClass('errBox')
        }
    }

    var isvalid = true

    $('.main-content .required:visible').each(function () {
        var IsDisplay = $(this).css('display') == 'none'

        if (
            (this.value == ' ' || this.value == '' || this.value == '-1') &&
            !$(this).is(':disabled') &&
            IsDisplay == false
        ) {
            $(this).addClass('errBox')
            isvalid = false
            if ($(this).is('select')) {
                var id = $(this).attr('id')
                $('#select2-' + id + '-container')
                    .parent()
                    .addClass('errBox')
            } else $(this).addClass('errBox')
            isvalid = false
        } else {
            $(this).removeClass('errBox')
            if ($(this).is('select')) {
                var id = $(this).attr('id')
                $('#select2-' + id + '-container')
                    .parent()
                    .removeClass('errBox')
            } else $(this).removeClass('errBox')
        }
    })

    if (viewVal == 5) {
        if ($('.main-content').find('input[type="radio"]:visible').length > 0) {
            if (
                $('.main-content')
                    .find('input[type="radio"]:visible:checked')
                    .val() == undefined
            ) {
                $('.main-content').find('label.genderLbl').addClass('errBox')
                /*alert('Please select mandatory field');*/
                return false
            } else {
                $('.main-content').find('label.genderLbl').removeClass('errBox')
            }
        }
    }

    //&& blankName == false
    //if ($('input[name="chkGender"]').val() == "-1" || $('input[name="chkGender"]').val() == "-") {
    //    $('input[name="chkGender"]').addClass("errorinputbox").removeAttr('disabled');
    //    isvalid = false;
    //}
    //else {
    //    $('input[name="chkGender"]').removeClass("errorinputbox");
    //}

    //if ($('input[name="chkGenderProposer"]').css('display') == 'block') {
    //    if ($('input[name="chkGenderProposer"]').val() == "-1" || $('input[name="chkGenderProposer"]').val() == "") {
    //        $('input[name="chkGenderProposer"]').addClass("errorinputbox").removeAttr('disabled');
    //        isvalid = false;
    //    }
    //    else {
    //        $('input[name="chkGenderProposer"]').removeClass("errorinputbox");
    //    }
    //}

    if (isvalid == false) {
        $('.loader').hide()
        /* alert('Input boxes marked in red color are required');*/
    }

    for (var i = 1; i < modalMainArray.length; i++) {
        getcategory = modalMainArray[i].category
    }

    var ProdId = $('#hdProductid').val()

    if (productIds.indexOf(ProdId) != -1 && valfundStr == '4') {
        if (getcategory == 7 || getcategory == 8) {
        } else {
            alert('Please Select Both Transfer Fund')
            return false
        }
    }

    return isvalid
    isvalidClick = true
    var mainAge = $('#lblLI_ENTRY_AGE').text()
    var childAge = calculateAge($('#' + idControl).val())
    var ptValue = $('#ddlPT option:selected').text()
    var calPt = 25 - childAge
    if (childAge == '' || childAge > 18) {
        alert('child age must be less than 18 years')
        $('#lbl' + idControl).html('')
        return false
    } else {
        $('#lbl' + idControl).html(calculateAge($('#' + idControl).val()))
    }
    if (ptValue >= calPt) {
        $('.CheckDob_' + ControlId).removeClass('errorinputbox')
        //$('#pptAmount_' + idControl).removeAttr("disabled");
        $('#ChildError').html('')
    } else {
        //alert(errorobject["child_err"]);
        $('#ChildError').html(
            'Child Policy Term cannot be greater than the Product Policy Term'
        )
        $('.CheckDob_' + ControlId).addClass('required errorinputbox')
        $('#pptAmount_' + idControl).html('')
        return false
    }
    var ageDiff = mainAge - childAge
    if (ageDiff >= 18) {
        $('#lbl' + idControl).html(calculateAge($('#' + idControl).val()))
        $('#pptAmount_' + idControl).removeAttr('disabled')
    } else {
        $('#ChildError').html(
            'Minimum Age Difference between Life Assured and Child Should be greater than 18 years'
        )
        //alert("Minimum Age Difference between Life Assured and Child Should be greater than 18 years");
        $('#pptAmount_' + idControl).html('')
        //$("#lbl" + idControl).html('');
        return false
    }
    if (isvalidClick == false) {
        $('.loader').hide()
    }
    return isvalidClick
}

var productData
var channelid
function getCategoryData(productId) {
    showLoader()
    var result = getParameterByName('channel', $('#hdnurl').val())
    if (result == 6) channelid = 6
    else channelid = ''
    $.ajax({
        type: 'POST',
        url: 'HomePage.aspx/GetCOLProductMap',
        data: "{ChannelId:'" + channelid + "'}",
        contentType: 'application/json',
        datatype: 'json',
        async: 'true',
        //url: "HomePage.aspx/GetColCategory",
        success: function (data) {
            productData = data.d
            bindCategory(productData)
            bindProductDD(productData, productId)
            //bindSubCategory(result)
        },
        failure: function (response) {
            hideLoader()
            alert('Something went wrong please try again')
        },
    })
}
var catHtml
function bindCategory(data) {
    $('#CategoryBox').empty()
    var ColCategorydata = data.ColCategory
    console.log(ColCategorydata)
    for (var i = 0; i < ColCategorydata.length; i++) {
        //activeDiv
        catHtml =
            '<div class="col-lg-3 col-md-3 col-sm-6 col-6 LeftRightPd d-flex m-b-2 dynLeftAlign" style="cursor:pointer">\
			<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 planBox " onclick="getActiveBox(this)" data-catid="' +
            ColCategorydata[i].CategoryId +
            '">\
			<div class="checkIcon"><i class="fas fa-check fl_12 textWhite"></i></div>\
			<div class="catIcon" >\
					<img src="' +
            websiteUrl +
            'images/NewDesignImages/' +
            ColCategorydata[i].Image +
            '" class="w-45"/></div>\
				<p class="MetLifeCircular-Normal planClr fl_16  l-h-21 m-t-2-5 w-75">' +
            ColCategorydata[i].SolutionName +
            '</p>\
				<p class="fl_14 NotoSans-Regular planSubTextClr m-t-0-5 ">' +
            ColCategorydata[i].Description +
            '</p>\
				<a href="' +
            ColCategorydata[i].Link +
            '" target="_blank" class="learMoreBtn m-t-0-5 inline-block underline  fl_12 LearnMoreClr NotoSans-Regular">Learn more</a>\
			</div>\
		</div>'
        $('#CategoryBox').append(catHtml)
        //ColCategorydata[i].Image
    }
    $('.planBox:eq(0)').addClass('activeDiv')
    $('.planBox:eq(0)').find('p').addClass('textWhite')
    $('.planBox:eq(0)').find('a').addClass('textWhite')
    $('.planBox:eq(0)').find('i').addClass('activeCheckClr')
    hideLoader()
}

var productIdPlatform
function ProductSelect() {
    productIds.push('60005')
    productIds.push('60013')
    productIds.push('60017')
    hideLoader()
    showLoader()
    // $('html, body').animate({ scrollTop: 0 }, 800);
    //$.scrollTo($('#contentDiv'), 500);
    $('#ProductInfo').removeClass('hide')
    var getProId = $('#drdSelectPlan option:selected').val()
    productIdPlatform = getProId
    FetchProductPlatform()
    if (circleOfLifeSol == '2' || circleOfLifeSol == '') circleOfLifeSol = '4'

    if (getProId.startsWith('800')) {
        window.location =
            websiteUrl +
            'SIS/solutionviewer.aspx?solid=' +
            getProId +
            '&circleId=' +
            circleOfLifeSol +
            ''
    }
    //if (getProId == "80002") {
    //    window.location = websiteUrl + 'SIS/solutionviewer.aspx?solid=80002&circleId=' + circleOfLifeSol + '';
    //}
    $('#hdProductid').val(getProId)
    $('#hdProductName').val($('#drdSelectPlan option:selected').text())
    ClearAll()

    FetchProductSourceData() //  Fetch Product Source Data
    ClearValidation() // Clear Validation
    GetSummaryData()
    setTimeout(function () {
        $('#ddlPT').change()
    }, 800)

    //console.log(Masters[0].DynamicKeywordList.Keywords);
}

function FetchProductPlatform() {
    $.ajax({
        type: 'POST',
        url: 'HomePage.aspx/GetProductPlatform',
        data: "{ProductId:'" + productIdPlatform + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            var Platform = data.d.Platform
            if (Platform != 4) {
                $('#OtherDetail').removeClass('hide')
            } else {
                $('#OtherDetail').addClass('hide')
            }
        },
        failure: function (response) {
            hideLoader()
            alert('Something went wrong please try again')
        },
    })
}

function bindProductDD(data, productId) {
    const distProducts = []
    const map = new Map()
    for (const item of productData.ProductData) {
        if (!map.has(item.Productid)) {
            //&& item.BuyOnline === true
            map.set(item.Productid, true)
            distProducts.push({ Id: item.Productid, Name: item.ProductName })
        }
    }
    distProducts.sort(SortByName)

    $('#drdSelectPlan').empty()
    var prodHtml = ''
    for (var i = 0; i < distProducts.length; i++) {
        prodHtml +=
            "<option value='" +
            distProducts[i].Id +
            "'>" +
            distProducts[i].Name +
            '</option>'
    }
    $('#drdSelectPlan').html(prodHtml)

    if ($.trim(productId) !== '') {
        nextView(3)
    }
    hideLoader()
}

function SortByName(a, b) {
    var aName = a.Name.toLowerCase()
    var bName = b.Name.toLowerCase()
    return aName < bName ? -1 : aName > bName ? 1 : 0
}
var circleOfLifeSol = ''
function getActiveBox(e) {
    if ($(e).hasClass('activeDiv')) {
        //$(e).removeClass('activeDiv');
        circleOfLifeSol = $(e).attr('data-catid')
        $(e).find('p').addClass('textWhite')
        $(e).find('a').addClass('textWhite')
        $(e).find('i').addClass('activeCheckClr')
    } else {
        $('.planBox.activeDiv').find('p').removeClass('textWhite')
        $('.planBox.activeDiv').find('a').removeClass('textWhite')
        $('.planBox.activeDiv').find('i').removeClass('activeCheckClr')
        $('.planBox.activeDiv').removeClass('activeDiv')
        $(e).addClass('activeDiv')
        circleOfLifeSol = $(e).attr('data-catid')
        $(e).find('p').addClass('textWhite')
        $(e).find('a').addClass('textWhite')
        $(e).find('i').addClass('activeCheckClr')
    }
    $('#divError').html('')
}

var arrCatData = []
function getActiveCatID() {
    showLoader()
    var getAttrCat
    $('.planBox').each(function () {
        if ($(this).hasClass('activeDiv')) {
            getAttrCat = $(this).attr('data-catid')
        }
    })
    bindSubCategory(getAttrCat)
    arrCatData.push(getAttrCat)
    $('.catBtnList:eq(0)').trigger('click')
}

//function FetchSubCategory(catId) {
//	$.ajax({
//		type: "POST",
//		url: "HomePage.aspx/GetColSubCategory",
//		data: "{ColId: " + catId + "}",
//		contentType: "application/json; charset=utf-8",
//		datatype: "json",
//		success: function (data) {
//			var subCat = data.d;
//			bindSubCategory(subCat);
//		},
//		failure: function (response) {
//			hideLoader();
//			alert("Something went wrong please try again");
//		}
//	});
//}
var subCatListHTML
var solnname
function bindSubCategory(catId) {
    $('#subCatBtns').empty()
    var SubCategoriesData = productData.COLSubCategories
    var ColCatg = productData.ColCategory
    var matCatIdData = $.grep(SubCategoriesData, function (element, index) {
        return element.CategoryId == catId
    })
    solnname = ColCatg.find((o) => o.CategoryId == catId)

    dataLayer.push({
        event: 'PNB-benefitIllustrator-Lifestage-selectPlan',

        SolutionSelected: solnname.SolutionName,

        category: 'PNB Benefit Illustrator',

        action: 'Proceed to select plan',

        label: 'Lifestage',
    })

    for (var i = 0; i < matCatIdData.length; i++) {
        subCatListHTML =
            '<li>\
                        <a href="javascript:void(0)" class="catBtnList MetLifeCircular-Normal" data-subcatid="' +
            matCatIdData[i].SubCategoryId +
            '" onclick="activeSubcat(this)">' +
            matCatIdData[i].SubCategory +
            '</a>\
                    </li>'
        $('#subCatBtns').append(subCatListHTML)
    }
    $('.catBtnList:eq(0)').addClass('activeCtaBtn')
    hideLoader()
}
var getsubCatID
var planType
function activeSubcat(e) {
    showLoader()
    $('a.catBtnList').removeClass('activeCtaBtn')
    $(e).addClass('activeCtaBtn')
    planType = $(e).text()
    $('#sliderData').empty()
    getsubCatID = $(e).attr('data-subcatid')
    bindProducts(getsubCatID)
}

function solutionPlan(solId) {
    window.location =
        websiteUrl +
        'SIS/solutionviewer.aspx?solid=80003&circleId=' +
        circleOfLifeSol +
        ''
}

var productListHTML = ''
function bindProducts(getsubCatID) {
    var productListData = productData.ProductData
    var matsubCatData = $.grep(productListData, function (element, index) {
        return element.COLSubCategory == getsubCatID // && element.BuyOnline === true;
    })
    for (var i = 0; i < matsubCatData.length; i++) {
        productListHTML =
            '<div class="col-lg-3 col-md-3 col-sm-6 col-12 planBoxLeftRightPd d-md-flex m-b-2 prodBox dynLeftAlign">'
        productListHTML +=
            '<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 productNameBox  noPadding" onclick="activePlan(this)">'

        productListHTML +=
            '<div class="">\
                            <img src="' +
            websiteUrl +
            'images/NewDesignImages/' +
            matsubCatData[i].ProductImage +
            '" class="w-100 brdRadiusImg" />\
                        </div>\
                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 boxPd relative">\
			           <div class="checkIcon checkTopAling"><i class="fas fa-check fl_12"></i></div>\
                            <p class="MetLifeCircular-Medium textClrBlack fl_18  l-h-21 m-t-1 w-82 prodId" id="' +
            matsubCatData[i].Productid +
            '">' +
            matsubCatData[i].ProductName +
            '</p>\
                            <p class="fl_10 NotoSans-Regular textClrBlack m-t-0-5 w-85">' +
            matsubCatData[i].CategoryDescriotion +
            '</p>\
                            <a href="' +
            matsubCatData[i].KnowMoreLink +
            '" target="_blank" class="m-t-0-5 m-b-1 inline-block knowMoreLink  fl_14 LearnMoreClr MetLifeCircular-Medium">Know More <i class="fas fa-angle-right rightAngle"></i></a>\
                        </div>\
                    </div>\
                </div>'

        $('.slick-slider').removeClass('slick-initialized slick-slider')
        $('#sliderData').append(productListHTML)
    }
    $('.productNameBox').removeClass('activeDiv')
    $('.productNameBox:eq(0)').addClass('activeDiv')
    //$('.productNameBox:eq(0)').find('p').addClass('textWhite');
    //$('.productNameBox:eq(0)').find('a').addClass('textWhite');
    //$('.productNameBox:eq(0)').find('i').addClass('activeCheckClr');

    $('.productNameBox:eq(0)').find('p').addClass('textWhite')
    $('.productNameBox:eq(0)').find('a').addClass('textWhite')
    $('.productNameBox:eq(0)').find('.rightAngle').addClass('textWhite')
    $('.productNameBox:eq(0)').find('.checkTopAling').addClass('activeCheckClr')

    hideLoader()
    //$(window).resize(function () {
    //if ($(window).width() > 768) {
    $('.autoplay')
        .not('.slick-initialized')
        .slick({
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: true,
            responsive: [
                {
                    dots: false,
                    breakpoint: 767,
                    settings: 'unslick',
                    //settings: {
                    //    slidesToShow: 1,
                    //    centerMode: true,
                    //    slidesToScroll: 1,
                    //    infinite: true,
                    //    dots: true
                    //}
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        infinite: true,
                        dots: true,
                    },
                },
            ],
        })
    //}
    //});
    //sliderInit();
    console.log(productData)
}

$(window).resize(function () {
    //if ($(window).width() < 768) {
    //    $('.slick-dots')
    //}
    $('.autoplay')
        .not('.slick-initialized')
        .slick({
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: true,
            responsive: [
                {
                    dots: false,
                    breakpoint: 767,
                    settings: 'unslick',
                    //settings: {
                    //    slidesToShow: 1,
                    //    centerMode: true,
                    //    slidesToScroll: 1,
                    //    infinite: true,
                    //    dots: true
                    //}
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        infinite: true,
                        dots: true,
                    },
                },
            ],
        })
    //}
})

function activePlan(e) {
    if ($(e).hasClass('activeDiv')) {
        //$(e).removeClass('activeDiv');
        $(e).find('p').addClass('textWhite')
        $(e).find('a').addClass('textWhite')
        $(e).find('.rightAngle').addClass('textWhite')
        $(e).find('.checkTopAling').addClass('activeCheckClr')
    } else {
        $('.productNameBox.activeDiv').find('p').removeClass('textWhite')
        $('.productNameBox.activeDiv').find('a').removeClass('textWhite')
        $('.productNameBox.activeDiv')
            .find('.rightAngle')
            .removeClass('textWhite')
        $('.productNameBox.activeDiv')
            .find('.checkTopAling')
            .removeClass('activeCheckClr')
        $('.productNameBox.activeDiv').removeClass('activeDiv')
        $(e).addClass('activeDiv')
        $(e).find('p').addClass('textWhite')
        $(e).find('a').addClass('textWhite')
        $(e).find('.rightAngle').addClass('textWhite')
        $(e).find('.checkTopAling').addClass('activeCheckClr')
    }
}
function prevView(preIdx) {
    if (preIdx == 1) {
        $('#progressSec').addClass('hide')
        $('#homePage_1').removeClass('hide')
        $('#homePage_2').addClass('hide')
        $(
            '#ProdInfoSection, #leftArrowModeInfo, #benefitDiv, #riderSection'
        ).addClass('hide')
    } else if (preIdx == 2) {
        $('#homePage_1').addClass('hide')
        $('#homePage_2').removeClass('hide')
        $('#homePage_3').addClass('hide')
        $('.progress-bar').css('width', '37%')
        $(
            '#ProdInfoSection, #leftArrowModeInfo, #benefitDiv , #riderSection,#inputSection'
        ).addClass('hide')
        $('#activeNo').text('1')

        //update title on mobile view
        if (
            /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                navigator.userAgent
            )
        ) {
            $('#progressText_1').removeClass('hide')
            $('#progressText_2').addClass('hide')
            $('#progressText_3').addClass('hide')
        }
    } else if (preIdx == 3) {
        if ($('#subCatBtns > li').length == 0) {
            prevView(2)
        } else {
            $('#homePage_1').addClass('hide')
            $('#homePage_2').addClass('hide')
            $('#homePage_3').removeClass('hide')
            $('#inputSection').addClass('hide')
            $('.progress-bar').css('width', '48%')
            $('#ProdInfoSection, #leftArrowModeInfo, #benefitDiv').addClass(
                'hide'
            )
            $('#activeNo').text('2')
            $('.slick-slider').slick('refresh')
            //update title on mobile view
            if (
                /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
                    navigator.userAgent
                )
            ) {
                $('#progressText_1').addClass('hide')
                $('#progressText_2').removeClass('hide')
                $('#progressText_3').addClass('hide')
            }
        }
    } else if (preIdx == 4) {
        $(
            '#ProdInfoSection, #leftArrowProdInfo, #benefitDiv, #riderSection'
        ).addClass('hide')
        $('#leftArrowModeInfo').addClass('hide')
        $('#basicInfoSec, #inputSection').removeClass('hide')
        $('#preArrowBasicInfo').removeClass('hide')
        $('.progress-bar').css('width', '62%')
        $('#homePage_1').addClass('hide')
        $('#homePage_2').addClass('hide')
        $('#homePage_3').addClass('hide')
        $('#drdSelectPlan').removeAttr('disabled')
        $('#ddlOpt1').val('-1')
    } else if (preIdx == 5) {
        $('#riderSection').addClass('hide')
        $('#leftArrowModeInfo').addClass('hide')
        $('#ProdInfoSection').removeClass('hide')
        $('#leftArrowProdInfo').removeClass('hide')
        $('#homePage_1').addClass('hide')
        $('#homePage_2').addClass('hide')
        $('#homePage_3').addClass('hide')
    }
}

function showProposerSec(e) {
    if ($(e).val() == 'No') {
        var getProposarDel = Masters[0].DynamicKeywordList.Keywords
        for (var j = 0; j < getProposarDel.length; j++) {
            if (getProposarDel[j].KeywordName == '@PROPOSER_NAME') {
                var pptHelpText = _.filter(getProposarDel, function (e) {
                    return e.KeywordName == '@PROPOSER_NAME'
                })[0].HelpText
                $('#txtProposerfullName').attr('data-bs-toggle', 'tooltip')
                $('#txtProposerfullName').attr(
                    'data-bs-original-title',
                    $.trim(pptHelpText)
                )
            } else if (getProposarDel[j].KeywordName == '@PROPOSER_DOB') {
                var ptHelpText = _.filter(getProposarDel, function (e) {
                    return e.KeywordName == '@PROPOSER_DOB'
                })[0].HelpText
                $('#txtProposerDOB').attr('data-bs-toggle', 'tooltip')
                $('#txtProposerDOB').attr(
                    'data-bs-original-title',
                    $.trim(ptHelpText)
                )
            }
        }
        $('[data-bs-toggle="tooltip"]').tooltip()
        $('#txtProposerfullName').val('')
        $('#txtProposerDOB').val('')
        $('input[name="chkGenderProposer"]:checked').prop('checked', false)
        document.getElementById('lblProposerAge').innerHTML = ''
        $('#ProposerSection').removeClass('hide')
    } else {
        $('#ProposerSection').addClass('hide')
        LoadDefaultValue()
    }
}

function showOtherSec(e) {
    if ($(e).val() == 'Yes') {
        $('#OtherSection').removeClass('hide')
    } else {
        $('#OtherSection').addClass('hide')
        LoadDefaultValue()
    }
}

//$(function() {

//    // listen for changes
//    $('input[type="radio"]').on('change', function(){

//        // get checked one
//        var $target = $('input[type="radio"]:checked');
//        // hide all divs with .showhide class
//        $(".showhide").hide();
//        // show div that corresponds to selected radio.
//        $( $target.attr('data-section') ).show();

//    // trigger the change on page load
//    }).trigger('change');

//});
// Fetch Product Initial Controls and Values by using Product Id
var masterData
var ProductUIN

// Fetch Product Source Data
function FetchProductSourceData() {
    var ProdId = $('#hdProductid').val()
    $('#HdnSourceInput').val('')
    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/GetSourceInput',
        data: "{ProductId:'" + ProdId + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            $('#HdnSourceInput').val(JSON.stringify(data.d))
            FetchOptions() // Fetch Product Fields
        },
    })
}
function FetchOptions() {
    var ProdId = $('#hdProductid').val()
    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/GetInitialValues',
        data: "{ProductId:'" + ProdId + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            masterData = data
            var OptionMaster = data.d.OptionMaster
            var OptionLevel = data.d.OptionLevel
            var PtPptMaster = data.d.PtPptMasters
            var DynamicKeywordList = data.d.DynamicKeywordList
            var InputOutputFields = data.d.InputOutputFields
            var Modes = data.d.Modes
            var Funds = data.d.Funds
            var Riders = data.d.Riders
            var RiderDetails = data.d.RiderDetails
            var FreezeDate = data.d.FreezeDate
            var FundStrategy = data.d.FundStrategy
            var ReverseCalcIO = data.d.ReverseCalcIO
            var ProductPWMap = data.d.ProductPWMap
            var InputKeywordDependency = data.d.InputKeywordDependency
            FieldsSequence = data.d.FieldsSequence
            ProductUIN = data.d.ProductMaster.ProductUIN
            $('#hdnFreezeDate').val(FreezeDate)
            ParentProductID = data.d.ProductMaster.ParentID
            if (ParentProductID != '60001') {
                $('#child_section').addClass('hide')
            }
            if (ProductPWMap != null && ProductPWMap.IsVisible) {
                $('#Withdrawal').removeClass('hide')
            } else {
                $('#Withdrawal').addClass('hide')
            }

            Masters = []
            Masters.push({
                OptionMaster: OptionMaster,
                OptionLevel: OptionLevel,
                PtPptMaster: PtPptMaster,
                DynamicKeywordList: DynamicKeywordList,
                InputOutputFields: InputOutputFields,
                Modes: Modes,
                Funds: Funds,
                Riders: Riders,
                RiderDetails: RiderDetails,
                FundStrategy: FundStrategy,
                ReverseCalcIO: ReverseCalcIO,
                InputKeywordDependency: InputKeywordDependency,
            })
            EnableDisable() // Enable Disable Field
            GetModeList() // Get Mode List related Prouct
            LoadOptionMaster() // Bind Product Option
            LoadDynamicField() // Bind Product Dynamic Control Fields
            LoadFundValue() // Bind Product Fund
            ShowRiders() // Bind Product Riders
            LoadValues() // Bind Product Values
            LoadFundStrategy() // Bind Product Fund Strategy
            LoadSequencingFields() //Change Sequencing of fields
            LoadQueryData() // Bind Product Control Value by using query string
            LoadChannel() // Bind Product Channel
            loadReverseCalc() // Bind Product Reverse Calculation
            AddToolTip() // Load Tooltip on Controller
            if ($('#Premium').is(':checked')) {
                $('#clickTrigger').trigger('click')
            }

            hideLoader()
            //$('select').each(function (i, obj) {
            //	if (!$(obj).hasClass('hide'))
            //		$(obj).select2();
            //});

            //var lis = $('#ddlLI_SALUTATION')[0].length;
            //if (lis == 0) {
            //	$('#liSAL').hide();
            //	$('#proSal').hide();

            //}
            //else {
            //	$('#liSAL').show();
            //	$('#proSal').show();
            //}

            if (
                Masters != null &&
                Masters.length > 0 &&
                Masters[0] != null &&
                Masters[0].RiderDetails != null &&
                Masters[0].RiderDetails.length > 0
            ) {
                $('#ProdInfoSection .proceedBar').text('PROCEED TO RIDERS')
            } else {
                $('#ProdInfoSection .proceedBar').text(
                    'Generate Benefit Illustration'
                )
            }
            if (data.d.ProductMaster.IsOnline === true) {
                $('.btnBuyOL').show()
            } else {
                $('.btnBuyOL').hide()
            }

            var distinctDependentKeywords = [
                ...new Set(
                    InputKeywordDependency.map((x) => x.DependentKeyword)
                ),
            ]
            for (var i = 0; i < distinctDependentKeywords.length; ++i) {
                var DependentKeyword = distinctDependentKeywords[i]
                    .replace('@', '')
                    .toUpperCase()
                $('.' + DependentKeyword).addClass('hide')
            }
        },
    })
}
// Load Product Option Controls
function LoadOptionMaster() {
    var json = Masters[0].OptionLevel
    var dynCtrl = $('#dynamiccontrol')
    var defField = $('#defField')

    $('#optionDiv').html('')

    for (var i = 0; json != null && i < json.length; ++i) {
        var getText = json[i].HelpText
        if (getText != null) {
            var replaceQoute = getText.replace("'", "'")
        } else {
            replaceQoute = ''
        }
        if (json[i].ProductId == 40009) {
            var k = json[i].OptionLevelId
            var v = json[i].OptionLevelName

            var sel =
                "<select id='ddlOpt" +
                i +
                "' onchange='OptionSelectChange(this)' disabled='disabled' class='form-control required OptionSelectDrop'></select>"
            $(sel).append("<option value='-1'>-- Select --</option>")

            var offsetctrl = ''
            if (i != 0 && i != 4 && i != 8) {
                offsetctrl = 'col-md-offset-1'
            } else {
                offsetctrl = ''
            }

            var htmlgenerate = ''
            htmlgenerate +=
                "<div class='col-lg-6 col-md-6 col-sm-6 col-xs-12 noPaddingMob dynLeftAlign' data-key= style='display:none' id='divoption" +
                i +
                "'>"
            htmlgenerate += "<div class='form-control-dynamic '>"
            htmlgenerate += '<div class="label_input labelHeight">'
            htmlgenerate += '<div class="hidden-side-label"></div>'
            htmlgenerate +=
                '<label class="autoalign title-field m-b-0-5">' + v + '</label>'
            htmlgenerate += '</div>'
            htmlgenerate += sel
            //     htmlgenerate += "<div id='divtxtOption" + i + "'></div>";
            htmlgenerate += '</div>'
            htmlgenerate += '</div>'

            htmlgenerate +=
                "<div class='col-md-6 col-xs-12 noPaddingMob hide ' id='divtxtOption" +
                i +
                "'>"
            htmlgenerate += "<div class='form-control-dynamic'>"
            htmlgenerate += '</div>'
            htmlgenerate += '</div>'
            $('#optionDiv').append(htmlgenerate)

            if (i == 1) {
                dynCtrl.insertAfter('#divtxtOption' + i)
                defField.insertAfter('#divtxtOption' + i)
            }

            LoadSubOptions(Number(i) + 1, 'Default', 0)
        } else {
            var k = json[i].OptionLevelId
            var v = json[i].OptionLevelName

            $('#dynPart').prepend(dynCtrl)
            $('#dynPart').prepend(defField)

            var sel =
                '<select id="ddlOpt' +
                i +
                '" onchange="OptionSelectChange(this)" disabled="disabled" class="form-control required" data-bs-toggle="tooltip" data-bs-original-title="' +
                $.trim(replaceQoute) +
                '"></select>'
            $(sel).append("<option value='-1'>-- Select --</option>")

            var offsetctrl = ''
            if (i != 0 && i != 4 && i != 8) {
                offsetctrl = 'col-md-offset-1'
            } else {
                offsetctrl = ''
            }

            var htmlgenerate = ''
            htmlgenerate +=
                "<div class='col-lg-6 col-md-6 col-sm-6 col-xs-12 noPaddingMob dynLeftAlign mb-3' style='' id='divoption" +
                i +
                "'>"
            htmlgenerate += "<div class='form-control-dynamic '>"
            htmlgenerate += '<div class="label_input labelHeight">'
            htmlgenerate += '<div class="hidden-side-label"></div>'
            htmlgenerate +=
                '<label class="autoalign title-field m-b-0-5">' + v + '</label>'
            htmlgenerate += '</div>'
            htmlgenerate += sel
            //     htmlgenerate += "<div id='divtxtOption" + i + "'></div>";
            htmlgenerate += '</div>'
            htmlgenerate += '</div>'

            htmlgenerate +=
                "<div class='col-lg-6 col-md-6 col-sm-6 col-xs-12 noPaddingMob dynLeftAlign mb-3 hide' id='divtxtOption" +
                i +
                "'>"
            htmlgenerate += "<div class='form-control-dynamic'>"
            htmlgenerate += '</div>'
            htmlgenerate += '</div>'

            $('#optionDiv').append(htmlgenerate)

            LoadSubOptions(Number(i) + 1, 'Default', 0)
        }
    }
}
function AddSide(id, lbl) {
    var str =
        '<div class="details row col-lg-12 col-md-12 col-sm-12"><span class="details-label col-md-10 col-xs-10">' +
        lbl +
        ':</span><span class="value col-md-14 col-xs-14" id="' +
        id +
        '"></span></div>'
    $('#sideDynamic').append(str)
}
// Enable Disabled Product Fields
function EnableDisable() {
    var id = $('#hdProductid').val()
    var json = Masters[0].InputOutputFields

    $('input:disabled').removeAttr('disabled')
    $('select:disabled').removeAttr('disabled')
    // $("#ProposerState").attr('disabled', 'disabled');

    //document.getElementById('txtAP').disabled = (json.AnnualPremium != 1);
    //document.getElementById('txtMP').disabled = (json.ModalPremium != 1);
    //document.getElementById('txtMI').disabled = (json.MI != 1);
    //document.getElementById('txtSA').disabled = (json.SA != 1);
    //document.getElementById('txtSAMF').disabled = (json.SAMF != 1);

    document.getElementById('KFD').style.display =
        $.grep(
            Masters[0].DynamicKeywordList.Keywords,
            function (element, index) {
                return element.KeywordName == '@KFD'
            }
        ).length == 0
            ? 'none'
            : 'block'

    document.getElementById('DivPinCode').style.display =
        $.grep(
            Masters[0].DynamicKeywordList.Keywords,
            function (element, index) {
                return element.KeywordName == '@PINCODE'
            }
        ).length == 0
            ? 'none'
            : 'block'

    document.getElementById('txtAP').style.display =
        json.AnnualPremium != 1 && json.AnnualPremium != 2 ? 'none' : 'block'
    document.getElementById('txtMP').style.display =
        json.ModalPremium != 1 && json.ModalPremium != 2 ? 'none' : 'block'
    document.getElementById('txtMI').style.display =
        json.MI != 1 && json.MI != 2 ? 'none' : 'block'
    document.getElementById('txtSA').style.display =
        json.SA != 1 && json.SA != 2 ? 'none' : 'block'

    document.getElementById('ddlPR_AP').style.display =
        json.AnnualPremium != 3 ? 'none' : 'block'
    document.getElementById('ddlPR_MP').style.display =
        json.ModalPremium != 3 ? 'none' : 'block'
    document.getElementById('ddlPR_MI').style.display =
        json.MI != 3 ? 'none' : 'block'
    document.getElementById('ddlPR_SA').style.display =
        json.SA != 3 ? 'none' : 'block'
    document.getElementById('ddlPR_SAMF').style.display =
        json.SAMF != 3 ? 'none' : 'block'

    document.getElementById('divPT').style.display =
        json.PT == 0 || json.PT == 2 ? 'none' : 'block'
    document.getElementById('divPPT').style.display =
        json.PPT == 0 ? 'none' : 'block'
    document.getElementById('divAP').style.display =
        json.AnnualPremium == 0 || json.AnnualPremium == 2 ? 'none' : 'block'
    document.getElementById('divMP').style.display =
        json.ModalPremium == 0 || json.ModalPremium == 2 ? 'none' : 'block'
    document.getElementById('divMI').style.display =
        json.MI == 0 || json.MI == 2 ? 'none' : 'block'
    document.getElementById('divSA').style.display =
        json.SA == 0 || json.SA == 2 ? 'none' : 'block'
    document.getElementById('divSAMF').style.display =
        json.SAMF == 0 || json.SAMF == 2 ? 'none' : 'block'

    document.getElementById('ddlPT').style.display =
        json.PT != 1 && json.PT != 3 ? 'none' : 'block'
    document.getElementById('ddlPPT').style.display =
        json.PPT != 1 && json.PPT != 3 ? 'none' : 'block'
    document.getElementById('txtPT').style.display =
        json.PT == 2 ? 'block' : 'none'
    document.getElementById('txtPPT').style.display =
        json.PPT == 2 ? 'block' : 'none'

    $('#sideDynamic').html('')
    json.SA != 0 ? AddSide('sidelblSA', 'Sum Assured') : ''
    json.SAMF != 0 ? AddSide('sidelblSAMF', 'SAMF') : ''
    json.AnnualPremium != 0 ? AddSide('sidelblAP', 'Annual Premium') : ''
    json.ModalPremium != 0 ? AddSide('sidelblMP', 'Modal Premium') : ''
    json.MI != 0 ? AddSide('sidelblMI', 'Monthly Income') : ''
    $('#displaypt').html('')
    $('#displayppt').html('')

    if (ParentProductID == '60005' || ParentProductID == '60013') {
        //$("#ProOption").removeClass("hide");
        //$("#ProHeadingGoal").removeClass("hide");
    } else {
        //$("#ProHeadingGoal").addClass("hide");
        //$("#ProOption").addClass("hide");
    }

    if (FieldsSequence.length > 0) {
        optionSeq =
            FieldsSequence.filter((p) => p.FieldType.toUpperCase() == 'OPTION')
                .length > 0
                ? Math.min.apply(
                      Math,
                      FieldsSequence.filter(
                          (p) => p.FieldType.toUpperCase() == 'OPTION'
                      ).map((p) => parseInt(p.SequenceNo))
                  )
                : 999
        ptSeq =
            FieldsSequence.filter((p) => p.FieldType.toUpperCase() == 'PT')
                .length > 0
                ? FieldsSequence.filter(
                      (p) => p.FieldType.toUpperCase() == 'PT'
                  ).map((p) => p.SequenceNo)[0]
                : 999
        pptSeq =
            FieldsSequence.filter((p) => p.FieldType.toUpperCase() == 'PPT')
                .length > 0
                ? FieldsSequence.filter(
                      (p) => p.FieldType.toUpperCase() == 'PPT'
                  ).map((p) => p.SequenceNo)[0]
                : 999

        if (ptSeq < pptSeq && ptSeq < optionSeq) {
            GetPTList(0)
        } else if (pptSeq < ptSeq && pptSeq < optionSeq) {
            GetPPTList(0)
        }
    } else if (id != 40009) {
        if (json.PT == 1 || json.PT == 3) GetPTList() // Get PT List

        // if (!$("#txtPT").is(":hidden") && !$('#' + 'ddlPPT').is(":hidden"))
        if (
            (json.PT == 2 || json.PT == 2) &&
            (json.PPT == 1 || json.PPT == 3)
        ) {
            GetPPTList(0) // Get PPT List using PT Value
        }
    } else {
        GetPTList(0) // Get PT List
    }
    //FillSolutionValues();
}
// Get Mode List
function GetModeList() {
    var Prod = $('#hdProductid').val()
    var json = Masters[0].Modes
    var dlProd = $('#dynInput_Mode')
    $('#dynInput_Mode').empty()
    //dlProd.append("<option selected='selected' value='-1'>-- Select --</option>");

    for (var i = 0; i < json.length; ++i) {
        if (json.length == 1) {
            dlProd.append(
                '<button type="button" class="annualselect activeModeBtn w-m-45 m-t-m-1" onclick="modeChange(this)" value="' +
                    json[i].ModeId +
                    '">' +
                    json[i].ModeName +
                    '</button>'
            )
            $(dlProd).trigger('click')
        } else {
            dlProd.append(
                '<button type="button" class="annualselect w-m-45 m-t-m-1" onclick="modeChange(this)" value="' +
                    json[i].ModeId +
                    '">' +
                    json[i].ModeName +
                    '</button>'
            )
        }
    }
    $(dlProd).find('button:eq(0)').addClass('activeModeBtn')
    //var selvalue = FetchSolutionData("@INPUT_MODE");
    //if (selvalue != "ITS NOT FOUND") { $(dlProd).val(selvalue); };

    //FetchSourceData('@INPUT_MODE', 'dynInput_Mode', 'DropDown');
}
// Load Product Sub Option by using Level, Sender and next Change Level
function LoadSubOptions(lvl, Sender, ChangeLevel) {
    var Prod = $('#hdProductid').val()
    var Parent = ''
    var PT = $('#txtPT').is(':hidden') ? $('#ddlPT').val() : '0'
    var PPT = $('#txtPPT').is(':hidden') ? $('#ddlPPT').val() : '0'
    var nolevels = Masters[0].OptionLevel.length

    var levl = lvl
    while (levl > 1) {
        Parent = Parent.concat($('#ddlOpt' + Number(levl - 2)).val()).concat(
            ','
        )
        levl = Number(levl) - 1
    }

    var data =
        Sender.toLowerCase() == 'default'
            ? FilterOptions(lvl, '', '0', '0', Sender, 0)
            : FilterOptions(lvl, Parent, PT, PPT, Sender, ChangeLevel)

    var dlProd = $('#ddlOpt' + (Number(lvl) - 1))
    var txtOpt = $('#txtOption' + (Number(lvl) - 1))

    var divProd = $('#divoption' + (Number(lvl) - 1))
    var divtxtOpt = $('#divtxtOption' + (Number(lvl) - 1))

    if (data == null) {
        $('.loader').hide()
        if (Prod != 40009) {
            LoadPTValue() // Load PT Value
        }

        //if (typeof $('#ddlOpt' + (Number(lvl))).val() === "undefined") {
        //    return;
        //}
        //else {
        //    LoadSubOptions(Number(lvl) + 1, Sender, ChangeLevel);
        //    return;
        //}
    }
    var json = data
    if (data == null) {
        $('.loader').hide()
    } else if (json == '' || json.length == 0) {
        $(dlProd).find('option').remove().end()
        dlProd.attr('disabled', 'disabled')
        $(txtOpt).val('')
        $('#lbltxtOption' + (Number(lvl) - 1)).html('')
        txtOpt.attr('disabled', 'disabled')
        $(divProd).hide()
        $(divtxtOpt).hide()

        //if (typeof $('#ddlOpt' + (Number(lvl))).val() === "undefined") {
        //    return;
        //}
        //else {
        //    LoadSubOptions(Number(lvl) + 1, Sender, ChangeLevel); // Load Sub Option
        //    return;
        //}
    } else {
        var id
        var dlProd = $('#ddlOpt' + (Number(lvl) - 1))
        $(dlProd).find('option').remove().end()
        dlProd.removeAttr('disabled')
        txtOpt.removeAttr('disabled')

        $(divProd).show()
        $(divtxtOpt).show()

        if (json.length == 1) {
            dlProd.append("<option value='-1'>Please Select</option>")
        } else {
            dlProd.append(
                "<option selected='selected' value='-1'>Please Select</option>"
            )
        }

        //  alert(json.length);

        for (var i = 0; i < json.length; ++i) {
            if (json.length == 1) {
                dlProd.append(
                    "<option selected='selected' value='" +
                        json[0][0] +
                        "'>" +
                        json[0][1] +
                        '</option>'
                )
                dlProd.trigger('change')
                dlProd.trigger('change')
                $(dlProd).trigger('change')
                if (json[i][1] == null || json[i][1] == '')
                    $('#divoption' + (Number(lvl) - 1)).css('display', 'none')
                OptionSelectChange($('#ddlOpt' + (Number(lvl) - 1)))
            } else {
                dlProd.append(
                    "<option value='" +
                        json[i][0] +
                        "'>" +
                        json[i][1] +
                        '</option>'
                )
                $(dlProd).trigger('change')
                //$(dlProd).select2().trigger('change');
            }
        }

        if ($('#hdProductid').val() == 12060 && lvl == 4) {
            $('#ddlOpt' + (Number(lvl) - 1) + " option[value='7']").remove()
        }

        if (json.length != 1) {
            if (FieldsSequence.length > 0) {
                var defaultValue = LoadDefaultData('Option', lvl, 'DropDown')

                if (defaultValue != 'ITS NOT FOUND') {
                    if (
                        $('#ddlOpt' + (Number(lvl) - 1) + ' option').filter(
                            function (index) {
                                return $(this).val() == defaultValue
                            }
                        ).length > 0
                    ) {
                        $(
                            '#ddlOpt' + (Number(lvl) - 1) + ' option:selected'
                        ).removeAttr('selected')
                        $('#ddlOpt' + (Number(lvl) - 1) + ' option')
                            .filter(function (index) {
                                return $(this).val() == defaultValue
                            })
                            .attr('selected', 'selected')
                        //$(dlProd).find("option:contains(" + defaultValue + ")").attr('selected', 'selected');
                        $('#ddlOpt' + (Number(lvl) - 1)).trigger('change')
                    }
                }
            }
        }
    }

    while (lvl <= nolevels) {
        lvl++
        if (typeof $('#ddlOpt' + (Number(lvl) - 1)).val() != 'undefined') {
            if (FieldsSequence.length > 0) {
                var currlevelseq = $.grep(FieldsSequence, function (j) {
                    return (
                        j.FieldId == Number(ChangeLevel) &&
                        j.FieldType.toUpperCase() == 'OPTION'
                    )
                }).map(function (a) {
                    return a.SequenceNo
                })
                if (Sender == 'PT') {
                    currlevelseq = $.grep(FieldsSequence, function (j) {
                        return j.FieldType.toUpperCase() == 'PT'
                    }).map(function (a) {
                        return a.SequenceNo
                    })
                    currlevelseq == undefined ? 0 : currlevelseq
                }

                var nextlevelseq = $.grep(FieldsSequence, function (j) {
                    return (
                        j.FieldId == Number(lvl) &&
                        j.FieldType.toUpperCase() == 'OPTION'
                    )
                }).map(function (a) {
                    return a.SequenceNo
                })
                if (
                    currlevelseq != null &&
                    nextlevelseq != null &&
                    nextlevelseq[0] < currlevelseq[0]
                ) {
                    continue
                }
            }
            LoadSubOptions(Number(lvl), Sender, ChangeLevel)
            return
        }
    }
    if (lvl > nolevels) {
        return
    }

    $(dlProd).trigger('change')

    BindDefaultValue()
}
// Filter Product Option
function FilterOptions(
    Level,
    ParentId,
    PTFormula,
    PPTFormula,
    Sender,
    ChangeLevel
) {
    var pid = $('#hdProductId').val()
    var lvl = Level
    var parId = ParentId.split(',')
    var ParentSelected = false
    var notSelectedLevels = []
    var no = lvl - 1

    $.each(parId, function () {
        try {
            if (jQuery.isNumeric(this) && this != -1) ParentSelected = true
            else notSelectedLevels.push(no)
        } catch (ex) {
            notSelectedLevels.push(no)
        }
        no--
    })

    var record = Masters[0]
    var opList = $.grep(record.OptionMaster, function (n) {
        return n.OptionLevelId == lvl
    }).map(function (p) {
        return p.OptionId
    })
    var PtPptMaster = record.PtPptMaster
    var OptionMaster = record.OptionMaster

    if (Sender.toLowerCase() === 'default') {
        if (FieldsSequence.length > 0) {
            var lvlSeq =
                FieldsSequence.filter(
                    (p) =>
                        p.FieldType.toUpperCase() == 'OPTION' &&
                        p.FieldId == lvl
                ).length > 0
                    ? FieldsSequence.filter(
                          (p) =>
                              p.FieldType.toUpperCase() == 'OPTION' &&
                              p.FieldId == lvl
                      ).map((p) => p.SequenceNo)[0]
                    : 999
            if (lvlSeq < ptSeq && lvlSeq < pptSeq) {
            } else if (
                $.grep(PtPptMaster, function (n, i) {
                    return (
                        n.OptionId != null &&
                        $.grep(opList, function (q) {
                            return n.OptionId === q
                        }).length > 0
                    )
                }).length > 0
            ) {
                return null
            }
        } else {
            if (
                $.grep(PtPptMaster, function (n, i) {
                    return (
                        n.OptionId != null &&
                        $.grep(opList, function (q) {
                            return n.OptionId === q
                        }).length > 0
                    )
                }).length > 0
            ) {
                return null
            }
        }

        var filt = $.grep(OptionMaster, function (n, i) {
            return n.OptionLevelId == lvl
        })
        if (ParentSelected) {
            var v = $.grep(filt, function (n, i) {
                return (
                    n.OptionParent === null ||
                    $.grep(parId, function (element) {
                        return $.inArray(element, n.OptionParent) !== -1
                    }).length > 0
                )
            })

            var result = v.map(function (a) {
                return [a.OptionId, a.OptionName]
            })
        } else {
            var v = $.grep(filt, function (n, i) {
                return n.OptionParent === null
            })

            var result = v.map(function (a) {
                return [a.OptionId, a.OptionName]
            })
            return result
        }
    } else if (Sender.toLowerCase() === 'option') {
        if (
            ParentSelected &&
            $.grep(OptionMaster, function (n) {
                return (
                    n.OptionLevelId === lvl &&
                    n.OptionParent !== '' &&
                    n.OptionParent !== null
                )
            }).length === 0
        ) {
            return null
        }

        var Parents = $.grep(OptionMaster, function (n) {
            return (
                n.OptionLevelId === lvl &&
                n.OptionParent !== '' &&
                n.OptionParent != null
            )
        }).map(function (o) {
            return o.OptionParent
        })
        var CombinedParent = Parents.toString()
        var ParentList = CombinedParent.split(',')
        var ParentLevels = $.grep(OptionMaster, function (n) {
            return $.inArray(n.OptionId.toString(), ParentList) !== -1
        })
            .map(function (p) {
                return p.OptionLevelId
            })
            .filter(function (value, index, self) {
                return self.indexOf(value) === index
            })

        if (
            $.grep(ParentLevels, function (n) {
                return n <= ChangeLevel
            }).length == 0 &&
            $.grep(ParentLevels, function (n) {
                return $.inArray(n, notSelectedLevels) !== -1
            }).length == 0
        )
            return null

        if (
            (PTFormula == '0' || PTFormula == 'null') &&
            (PPTFormula == '0' || PPTFormula == 'null')
        ) {
            if (
                $.grep(PtPptMaster, function (n) {
                    return (
                        n.OptionId != null &&
                        $.grep(opList, function (p) {
                            return p == n.OptionId
                        }).length > 0
                    )
                })
            ) {
                return null
            }

            var filt = $.grep(OptionMaster, function (n) {
                return n.OptionLevelId == lvl
            })
            var v = $.grep(filt, function (n, i) {
                return (
                    n.OptionParent === null ||
                    $.grep(parId, function (element) {
                        return (
                            $.inArray(element, n.OptionParent.split(',')) !== -1
                        )
                    }).length > 0
                )
            })

            var result = v.map(function (a) {
                return [a.OptionId, a.OptionName]
            })
            return result
        } else {
            if (
                $.grep(PtPptMaster, function (n) {
                    return (
                        n.OptionId != null &&
                        $.grep(opList, function (p) {
                            return p == n.OptionId
                        }).length > 0
                    )
                }).length > 0
            ) {
                var opt1 = $.grep(PtPptMaster, function (n) {
                    return (
                        (n.PTFormula == PTFormula ||
                            n.PTFormula == null ||
                            n.PTFormula == '0') &&
                        (n.PPTFormula == PPTFormula ||
                            n.PPTFormula == null ||
                            n.PPTFormula == '0')
                    )
                })
                    .map(function (p) {
                        return p.OptionId
                    })
                    .filter(function (value, index, self) {
                        return self.indexOf(value) === index
                    })
                var opt2 = $.grep(opt1, function (n) {
                    return n != null
                })

                if (
                    $.grep(opt1, function (n) {
                        return n == null
                    }).length > 0
                ) {
                    var filt = $.grep(OptionMaster, function (n) {
                        return n.OptionLevelId == lvl
                    })
                    var v = $.grep(filt, function (n, i) {
                        return (
                            n.OptionParent === null ||
                            $.grep(parId, function (element) {
                                return (
                                    $.inArray(
                                        element,
                                        n.OptionParent.split(',')
                                    ) !== -1
                                )
                            }).length > 0
                        )
                    })

                    var result = v.map(function (a) {
                        return [a.OptionId, a.OptionName]
                    })
                    return result
                } else {
                    var filt = $.grep(OptionMaster, function (n) {
                        return (
                            n.OptionLevelId == lvl &&
                            $.grep(opt2, function (k) {
                                return n.OptionId == k
                            }).length > 0
                        )
                    })
                    var v = $.grep(filt, function (n, i) {
                        return (
                            n.OptionParent === null ||
                            $.grep(parId, function (element) {
                                return (
                                    $.inArray(
                                        element,
                                        n.OptionParent.split(',')
                                    ) !== -1
                                )
                            }).length > 0
                        )
                    })

                    var result = v.map(function (a) {
                        return [a.OptionId, a.OptionName]
                    })
                    return result
                }
            } else {
                var filt = $.grep(OptionMaster, function (n) {
                    return n.OptionLevelId == lvl
                })
                var v = $.grep(filt, function (n, i) {
                    return (
                        n.OptionParent === null ||
                        $.grep(parId, function (element) {
                            return (
                                $.inArray(
                                    element,
                                    n.OptionParent.split(',')
                                ) !== -1
                            )
                        }).length > 0
                    )
                })

                var result = v.map(function (a) {
                    return [a.OptionId, a.OptionName]
                })
                return result
            }
        }
    } else if (Sender.toLowerCase() === 'pt') {
        if (
            $.grep(PtPptMaster, function (n) {
                return (
                    n.OptionId != null &&
                    $.grep(opList, function (p) {
                        return p == n.OptionId
                    }).length > 0
                )
            }).length == 0
        )
            return null

        var opt1 = $.grep(PtPptMaster, function (n) {
            return (
                (n.PTFormula == PTFormula ||
                    n.PTFormula == null ||
                    n.PTFormula == '0') &&
                (n.PPTFormula == PPTFormula ||
                    n.PPTFormula == null ||
                    n.PPTFormula == '0')
            )
        })
            .map(function (p) {
                return p.OptionId
            })
            .filter(function (value, index, self) {
                return self.indexOf(value) === index
            })
        var opt2 = $.grep(opt1, function (n) {
            return n != null
        })

        if (
            $.grep(opt1, function (n) {
                return n == null
            }).length > 0
        ) {
            var filt = $.grep(OptionMaster, function (n) {
                return n.OptionLevelId == lvl
            })
            var v = $.grep(filt, function (n) {
                return (
                    n.OptionParent === null ||
                    $.grep(parId, function (element) {
                        return (
                            $.inArray(element, n.OptionParent.split(',')) !== -1
                        )
                    }).length > 0
                )
            })

            var result = v.map(function (a) {
                return [a.OptionId, a.OptionName]
            })
            return result
        } else {
            var filt = $.grep(OptionMaster, function (n) {
                return (
                    n.OptionLevelId == lvl &&
                    $.grep(opt2, function (q) {
                        return n.OptionId === q
                    }).length > 0
                )
            })
            var v = $.grep(filt, function (n) {
                return (
                    n.OptionParent === null ||
                    $.grep(parId, function (element) {
                        return (
                            $.inArray(element, n.OptionParent.split(',')) !== -1
                        )
                    }).length > 0
                )
            })

            var result = v.map(function (a) {
                return [a.OptionId, a.OptionName]
            })
            return result
        }
    }
    return null
}
function RefreshOption(lvl) {
    var opts = ''
    var txts = ''
    var i = 0
    while (true) {
        var ddlopt = $('#ddlOpt' + i)
        if (typeof $('#ddlOpt' + i).val() === 'undefined') {
            break
        }

        if (!$('#ddlOpt' + i + ' option:selected').index() > 0) {
            i++
            continue
        }

        opts += $('#ddlOpt' + i + ' option:selected').val() + ','
        if (
            typeof $('#txtOption' + i).val() === 'undefined' &&
            typeof $('#chkOption' + i).val() === 'undefined'
        ) {
            txts += ','
        } else if (
            !(typeof $('#txtOption' + i).val() === 'undefined') &&
            $('#txtOption' + i).hasClass('dynDOB')
        ) {
            txts += calculateAge($('#txtOption' + i).val()) + ','
        } else if (!(typeof $('#chkOption' + i).val() === 'undefined')) {
            if ($('#chkOption' + i).is(':checked')) txts += '1,'
            else txts += '0,'
        } else {
            txts += $('#txtOption' + i).val() + ','
        }

        i++
    }
    return [opts, txts]
}
// On Option value change this will execute
function OptionSelectChange(id) {
    if (id.selectedIndex == 0 || id.value == undefined) return
    var sdsd = $(id).is(':disabled')
    var Prod = $('#hdProductid').val()
    var OptionId = id.value

    var lvl = id.id.substring(6, id.id.length)

    if (ParentProductID == 14006 && lvl == 0) {
        if ($('#ddlOpt0').val() == 1) {
            /*$("#ddlReverseDrpdwn*/
            $("#ddlReverseDrpdwn option[value='INCOME_G']").hide()
            $('#ddlReverseDrpdwn').val('@PR_MODALPREM')
            $('#ddlReverseDrpdwn').trigger('change')
        } else {
            $("#ddlReverseDrpdwn option[value='INCOME_G']").show()
            $('#ddlReverseDrpdwn').val('@PR_MODALPREM')
            $('#ddlReverseDrpdwn').trigger('change')
        }
    }

    if (
        ParentProductID == 60028 &&
        id.parentElement.querySelector('label').innerHTML == 'No. Of Children'
    ) {
        var childCount =
            $(id).find('option:selected').text() != 'select'
                ? parseInt($(id).find('option:selected').text())
                : 0

        if (childCount != 0) {
            for (var i = 0; i < childCount; i++) {}
        }
    }
    var opList = $.grep(Masters[0].OptionMaster, function (n) {
        return n.OptionId == OptionId
    })
    //var opList = $.grep(Masters[0].OptionLevel, function (n) { return n.OptionId == OptionId; });
    var opLavelList = $.grep(Masters[0].OptionLevel, function (n) {
        return n.OptionLevelId == opList[0].OptionLevelId
    })
    if (
        ParentProductID != 12065 ||
        (ParentProductID == 12065 && id.id != 'ddlOpt3')
    ) {
        LoadSubOptions(Number(lvl) + 2, 'Option', Number(lvl) + 1) // Load Product Sub Option
    }

    if (lvl == 0 && ParentProductID == 40009) {
        GetPTList() // Get PT List
    }
    if (lvl == 1 && ParentProductID == 40009) {
        var PT = $('#ddlPT').val()
        GetPPTList(PT) // Get PPT List using PT Value
    }
    if (FieldsSequence.length > 0) {
        var triggerfunctiondata = FieldsSequence.filter(
            (p) =>
                p.FieldType.toUpperCase() == 'OPTION' &&
                p.FieldId == Number(lvl) + 1
        )
        var triggerFunction =
            triggerfunctiondata.length > 0
                ? triggerfunctiondata.map((p) => p.ChangeTriggerFunction)[0]
                : ''
        if (
            triggerFunction != null &&
            triggerFunction != '' &&
            triggerFunction != 'NULL'
        ) {
            //if ((Prod == 40045 || Prod == 40048) && lvl == 3) {
            //    if ($("#ddlOpt0").val() == '4') {
            //        GetPTList($("#ddlOpt0").val());
            //    }
            //    else {
            //        GetPTList($("#ddlOpt3").val());
            //    }
            //} else if ((Prod == 40049) && lvl == 1) {
            //    if ($("#ddlOpt0").val() == '3') {
            //        GetPTList($("#ddlOpt0").val());
            //    }
            //    else {
            //        GetPTList($("#ddlOpt1").val());
            //    }
            //}
            //else {
            //    eval(triggerFunction);
            //}

            eval(triggerFunction)
        }
    }
    var dvt = $('#divtxtOption' + lvl)
    dvt.html('')

    setTimeout(function () {
        $('#txtOption5').change(function () {
            $('#lblAge5').text(calculateAge($('#txtOption5').val()) + ' years')
        })
    }, 1000)

    if (ParentProductID == 12065 && id.id == 'ddlOpt1') {
        if (lvl == 1 && $('#ddlOpt1').val() == '22') {
            $('#txtOption4')
                .val($('#txtLifeAssuredFirstName').val())
                .attr('disabled', 'disabled')
            $('#txtOption5')
                .val($('#txtAge').val())
                .attr('disabled', 'disabled')
            $('#lblAge5').text($('#lblLI_ENTRY_AGE').text())
            $('#ddlOpt2').attr('disabled', 'disabled')
            let GenderVAL = $('input[name="chkGender"]:checked').val()
            if (GenderVAL.startsWith('M')) {
                $('#ddlOpt3')
                    .val('24')
                    .attr('selected', 'selected')
                    .attr('disabled', 'disabled')
                $('#ddlOpt6')
                    .val('36')
                    .attr('selected', 'selected')
                    .attr('disabled', 'disabled')
            } else if (GenderVAL.startsWith('F')) {
                $('#ddlOpt3')
                    .val('23')
                    .attr('selected', 'selected')
                    .attr('disabled', 'disabled')
                $('#ddlOpt6')
                    .val('27')
                    .attr('selected', 'selected')
                    .attr('disabled', 'disabled')
            }
        } else {
            $('#txtOption4').val('').removeAttr('disabled')
            $('#txtOption5').val('').removeAttr('disabled')
            $('#ddlOpt6')
                .val('-1')
                .attr('selected', 'selected')
                .removeAttr('disabled')
        }
    }

    if (opList[0] == null || opList[0].InputFieldType == null) {
        if (ParentProductID == 12057) {
            if (
                $('#ddlOpt0').val() == 2 &&
                $('#ProposerSection').hasClass('hide') == true
            ) {
            } else {
                LoadDefaultValue()
            }
        }
        dvt.addClass('hide')
        return
    }

    if ($('#txtOption4').is(':disabled') == false) {
        var formControlDyn = ''
        dvt.removeClass('hide')
        formControlDyn =
            "<div class='label_input labelHeight'><div class='hidden-side-label'></div><label class='autoalign m-b-0-5' autocomplete='off'>" +
            opList[0].InputFieldName +
            '</label></div>'

        if (opList[0].InputFieldType.toUpperCase() == 'DOB') {
            formControlDyn +=
                "<div id='borrowerDOB" + lvl + "' class='relative'></div>"
            dvt.append(
                '<div class="form-control-dynamic">' + formControlDyn + '</div>'
            )
            $('#borrowerDOB' + lvl).append(
                "<input type='text' id='txtOption" +
                    lvl +
                    "' class='dynDOB form-control DOB required errOPTION_VALUE_" +
                    (Number(lvl) + 1) +
                    "' name='dob'  style='padding-bottom: 5px;' data-bs-toggle='tooltip'  data-bs-original-title='" +
                    $.trim(opLavelList[0].HelpText) +
                    "'/>"
            )
            $('#borrowerDOB' + lvl).append(
                '  <p id="lblAge' +
                    lvl +
                    '" class="ageCalValue fl_10 NotoSans-Regular">0 Year</p>'
            )
        } else if (opList[0].InputFieldType.toUpperCase() == 'STRING') {
            formControlDyn +=
                "<input type='text'  id='txtOption" +
                lvl +
                "' class='form-control mb-3 required errOPTION_VALUE_" +
                (Number(lvl) + 1) +
                "' data-bs-toggle='tooltip' autocomplete='off' data-bs-original-title='" +
                $.trim(opLavelList[0].HelpText) +
                "'/>"
            dvt.append(
                '<div class="form-control-dynamic">' + formControlDyn + '</div>'
            )
        } else if (opList[0].InputFieldType.toUpperCase() == 'CHECKBOX') {
            formControlDyn +=
                "<input type='checkbox' id='chkOption" +
                lvl +
                "' class='checkBoxOption mb-3 errOPTION_VALUE_" +
                (Number(lvl) + 1) +
                "' data-bs-toggle='tooltip'  data-bs-original-title='" +
                $.trim(opLavelList[0].HelpText) +
                "'/>"
            dvt.append(
                '<div class="form-control-dynamic">' + formControlDyn + '</div>'
            )
            $('#chkOption' + lvl)
                .parent()
                .parent()
                .find('.label_input')
                .attr(
                    'style',
                    'text-align:center !important;margin:0 !important;'
                )
        } else {
            if (ParentProductID == 12023 && lvl == 14) {
                formControlDyn +=
                    "<input type='number' step='any' id='txtOption" +
                    lvl +
                    "' class='form-control  required errOPTION_VALUE_" +
                    (Number(lvl) + 1) +
                    "' onchange='SpouseUW();' data-bs-toggle='tooltip'  data-bs-original-title='" +
                    $.trim(opLavelList[0].HelpText) +
                    "' style='height: 37px!important;'/>"
            } else if (Prod == 12027 && lvl == 3) {
                formControlDyn +=
                    "<input type='text' step='any' id='txtOption" +
                    lvl +
                    "' class='form-control dynDOB errOPTION_VALUE_" +
                    (Number(lvl) + 1) +
                    "' placeholder='DD/MM' data-bs-toggle='tooltip'  data-bs-original-title='" +
                    $.trim(opLavelList[0].HelpText) +
                    "' style='height: 37px!important;'/>"
            } else if (Prod == 12062 && lvl == 3) {
                formControlDyn +=
                    "<input type='text' step='any' id='txtOption" +
                    lvl +
                    "' class='form-control dynDOB errOPTION_VALUE_" +
                    (Number(lvl) + 1) +
                    "' placeholder='DD/MM'/>"
            } else {
                formControlDyn +=
                    "<input type='number' step='any' id='txtOption" +
                    lvl +
                    "' class='form-control  required errOPTION_VALUE_" +
                    (Number(lvl) + 1) +
                    "' data-bs-toggle='tooltip'  data-bs-original-title='" +
                    $.trim(opLavelList[0].HelpText) +
                    "' style='height: 37px!important;'/>"
            }

            dvt.append(
                '<div class="form-control-dynamic">' + formControlDyn + '</div>'
            )
        }
    }

    if (ParentProductID == 12057) {
        if ($('#ddlOpt0').val() == 2 && !$('#ddlOpt2').is(':disabled')) {
            $('.Occupation_Extra_morbidity').addClass('hide')
            $('.Resident_Extra_Morbidity').addClass('hide')
            $('.Sport_Extra_Morbidity').addClass('hide')
            $('.Other_Extra_Morbidity').addClass('hide')
            $('.AGE_EXTRA_MORBIDITY').addClass('hide')
            $('.Extra_Morbidity').addClass('hide')
            $('.Resident_Extra_Spouse').removeClass('hide')
            $('.Occupation_Extra_Spouse').removeClass('hide')
            $('.Sport_Extra_Spouse').removeClass('hide')
            $('.Other_Extra_Spouse').removeClass('hide')
            $('.EMR_RATE_SPOUSE').removeClass('hide')
            $('.AGE_EXTRA_SPOUSE').removeClass('hide')
        } else {
            LoadDefaultValue()
        }
    }
    $('[data-bs-toggle=tooltip]').tooltip()
}

$(document).on('keypress', '#txtOption8', function (e) {
    if (ParentProductID == 12023 || ParentProductID == 12013) {
        if (!/[a-zA-Z ]/i.test(String.fromCharCode(e.keyCode))) {
            e.preventDefault()
            return false
        }
    }
})

$(document).on('keypress', '#txtOption10', function (e) {
    if (ParentProductID == 12013) {
        if (!/[a-zA-Z ]/i.test(String.fromCharCode(e.keyCode))) {
            e.preventDefault()
            return false
        }
    }
})

$(document).on('keypress', '#txtProposerfullName', function (e) {
    if (!/[a-zA-Z0-9 ]/i.test(String.fromCharCode(e.keyCode))) {
        e.preventDefault()
        return false
    }
})

// Load Dynamic Field for Products
function LoadDynamicField() {
    var data = Masters[0].DynamicKeywordList // Get Dynamic Keyword List from Master Array
    $('#dynamiccontrol').html('')
    var json = data.Keywords
    var listval = data.ListVals
    var genderselected = $('#ddlLI_GENDER').val()
    var extrakwds = [
        '@Occupation_Extra_Spouse',
        '@Resident_Extra_Spouse',
        '@Sport_Extra_Spouse',
        '@Other_Extra_Spouse',
        '@Occupation_Extra_morbidity',
        '@Resident_Extra_Morbidity',
        '@Sport_Extra_Morbidity',
        '@Other_Extra_Morbidity',
        '@AGE_EXTRA_MORBIDITY',
        '@EMR_RATE_SPOUSE',
        '@AGE_EXTRA_SPOUSE',
        '@Extra_Morbidity',
    ]
    var underwritingkwds = [
        '@emr_rate',
        '@Occupation_Extra',
        '@Resident_Extra',
        '@Sport_Extra',
        '@Other_Extra',
    ]

    //   alert(JSON.stringify(json));
    $('#HdnCompanyId').val(JSON.stringify(json))
    $('#divEMRFlat').css('display', 'none')
    $('#ddlPR_EMRID').removeClass('required')
    $('#ddlPR_FLATEXTRAID').removeClass('required')
    $('#divChannel').css('display', 'block')

    var htmlgenerate = ''
    var j = 0
    var sourcetype = []
    for (var i = 0; i < json.length; ++i) {
        var KeywordName = json[i].KeywordName.replace('@', '')
        var FieldCaption = json[i].FieldCaption
        var IsMapped = json[i].IsMapped
        var FieldType = $.trim(json[i].ControlType)
        var OnlyForUnder = json[i].OnlyForUnderwriter
        if (OnlyForUnder) continue

        var labelclassname = $('.' + KeywordName)

        if (KeywordName.toUpperCase() == 'PR_FLATEXTRAID') {
            $('#divEMRFlat').css('display', 'block')
        } else if (KeywordName.toUpperCase() == 'PR_EMRID') {
            $('#divEMRFlat').css('display', 'block')
        }
        //else if (KeywordName.toUpperCase() == 'PR_CHANNEL') {
        //    $('#divChannel').css("display", "block");
        //}

        if (IsMapped == false || IsMapped == null) {
            // If Ismapped == false then rendered products fields
            var offsetctrl = ''
            if (j != 0 && j != 1 && j != 4 && j != 8) {
                offsetctrl = 'col-md-offset-1'
            } else {
                offsetctrl = ''
            }

            if (FieldType.toUpperCase() == 'CHECKBOX') {
                // FieldType is Checkbox
                htmlgenerate +=
                    '<div class="col-lg-6 col-sm-6 col-xs-12 dynLeftAlign" style="margin-bottom: 17px;" data-key="' +
                    json[i].KeywordName +
                    '">'
                htmlgenerate +=
                    '<div class="form-control-dynamic chkboxheight m-b-0Field">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                htmlgenerate +=
                    '<div class="col-lg-6 col-xs-6 text-center"><input type="checkbox" class="dynamic_checkbox err' +
                    KeywordName.toUpperCase() +
                    '" id="dyn' +
                    KeywordName +
                    '" /></div>'
                htmlgenerate += '</div>'
                htmlgenerate += '</div>'
            } else if (FieldType.toUpperCase() == 'RADIO') {
                // FieldType is Radio
                htmlgenerate +=
                    '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 " id="empdis">'
                htmlgenerate +=
                    '<label class="NotoSans-Regular fl_14 textClr_3 m-b-0-5 ">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate +=
                    '<div class="col-lg-12 radio-input input-group ">'
                htmlgenerate += '<div class="row">'
                for (var a = 0; a < listval.Values.length; a++) {
                    if (
                        listval.Values[a].Keyword.toUpperCase() ==
                        json[i].KeywordName.toUpperCase()
                    ) {
                        var args = listval.Values[a].valuePair
                        for (var key in args) {
                            if (args.hasOwnProperty(key)) {
                                htmlgenerate +=
                                    '<div class="col-lg-6 col-6  ps-0" style="padding-left:0px !important;">'
                                htmlgenerate +=
                                    '<input type="radio" id="rd' +
                                    [key + KeywordName] +
                                    '" name="' +
                                    KeywordName +
                                    '" class="dynRadio_' +
                                    KeywordName +
                                    ' required" data-key="' +
                                    json[i].KeywordName +
                                    '" value="' +
                                    key +
                                    '">'
                                htmlgenerate +=
                                    '<label for="rd' +
                                    [key + KeywordName] +
                                    '" class="bg-white genderLbl  text-center vertical-Align_Center empDiscount">'
                                htmlgenerate +=
                                    '<span class="fl_14_imp NotoSans-Regular p-t-025 txtCntr">' +
                                    args[key] +
                                    '</span></label>'
                                htmlgenerate += '</div>'
                                //htmlgenerate += selvalue == key ? '<option selected="selected" value="' + key + '">' + args[key] + '</option>' : '<option value="' + key + '">' + args[key] + '</option>';
                            }
                        }
                        break
                    }
                }
                htmlgenerate += '</div></div></div>'
            } else if (FieldType.toUpperCase() == 'DROPDOWN') {
                // FieldType is Select
                if (
                    $('#hdProductid').val() == '12063' &&
                    (KeywordName.toUpperCase() == 'NATURE_OF_WITHDRAWL' ||
                        KeywordName.toUpperCase() == 'EMPLOYEE_CAT')
                ) {
                    htmlgenerate +=
                        '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 hide ' +
                        KeywordName.toUpperCase() +
                        '" style="display: block;" data-key="' +
                        KeywordName.toUpperCase() +
                        '">'
                } else if (
                    $('#hdProductid').val() == '12057' &&
                    extrakwds.includes(json[i].KeywordName)
                ) {
                    htmlgenerate +=
                        '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 p-0 hide ' +
                        KeywordName +
                        '" data-key="' +
                        json[i].KeywordName +
                        '">'
                } else {
                    htmlgenerate +=
                        '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 p-0 " data-key="' +
                        json[i].KeywordName +
                        '">'
                }
                htmlgenerate += '<div class="form-control-dynamic p-m-0">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field m-b-0-5">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                if (KeywordName.toUpperCase() == 'PR_CHANNEL')
                    htmlgenerate +=
                        '<select class="form-control required err' +
                        KeywordName.toUpperCase() +
                        '"onchange="dynSelectChange(this)" id="dyn' +
                        KeywordName +
                        '" onChange="loadOptionOnChannel()"  data-bs-toggle="tooltip" title="' +
                        $.trim(json[i].HelpText) +
                        '"><option value="-1">Select</option>'
                else if (
                    KeywordName.toUpperCase() == 'NATURE_OF_WITHDRAWL' ||
                    KeywordName.toUpperCase() == 'EMPLOYEE_CAT'
                )
                    htmlgenerate +=
                        '<select class="form-control required err' +
                        KeywordName.toUpperCase() +
                        '"onchange="dynSelectChange(this)" id="dyn' +
                        KeywordName +
                        '" onChange="loadSubChannel()"><option value="-1">Select</option>'
                else
                    htmlgenerate +=
                        '<select class="form-control required err' +
                        KeywordName.toUpperCase() +
                        '"onchange="dynSelectChange(this)" id="dyn' +
                        KeywordName +
                        '" data-bs-toggle="tooltip" title="' +
                        $.trim(json[i].HelpText) +
                        '"><option value="-1">Select</option>'

                //var selvalue = FetchSolutionData("@" + KeywordName);

                for (var ii = 0; ii < listval.Values.length; ii++) {
                    if (
                        listval.Values[ii].Keyword.toUpperCase() ==
                        json[i].KeywordName.toUpperCase()
                    ) {
                        var args = listval.Values[ii].valuePair
                        for (var key in args) {
                            if (args.hasOwnProperty(key)) {
                                htmlgenerate +=
                                    '<option  value="' +
                                    key +
                                    '">' +
                                    args[key] +
                                    '</option>'
                                //htmlgenerate += selvalue == key ? '<option selected="selected" value="' + key + '">' + args[key] + '</option>' : '<option value="' + key + '">' + args[key] + '</option>';
                            }
                        }
                        break
                    }
                }

                htmlgenerate += '</select></div></div>'
                sourcetype.push({
                    key: '@' + KeywordName,
                    ctrl: 'dyn' + KeywordName,
                    type: 'DropDown',
                })
            } else if (FieldType.toUpperCase() == 'DOB') {
                // FieldType is DOB
                htmlgenerate +=
                    '<div class="col-lg-3 col-md-3 col-sm-9 col-xs-12 dynLeftAlign"  data-key="' +
                    json[i].KeywordName +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate +=
                    '<div class="col-lg-10 col-md-10 col-sm-9 child_DOB noPadding">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                htmlgenerate += '<div class="input-group date">'
                htmlgenerate += '<span class="fa fa-times clear-date"></span>'
                //var selvalue = FetchSolutionData("@" + KeywordName);
                //if (selvalue != "ITS NOT FOUND") {
                //	var d = new Date($("#hdnFreezeDate").val());

                //	var year = d.getFullYear() - Number(selvalue);
                //	htmlgenerate += '<input type="text" class="dynDOB DOB form-control required err' + KeywordName.toUpperCase() + '" value="01 Jan ' + year + '" id="dyn' + KeywordName + '" onchange="ChangeDate(this.id);" />';
                //}
                //else {
                htmlgenerate +=
                    '<input type="text" class="dynDOB DOB mb-3 form-control required err' +
                    KeywordName.toUpperCase() +
                    '" id="dyn' +
                    KeywordName +
                    '" onchange="ChangeDate(this.id);" style="padding-bottom: 5px;" data-bs-toggle="tooltip" title="' +
                    $.trim(json[i].HelpText) +
                    '"/>'
                //}
                htmlgenerate +=
                    '<span class="input-group-addon"><span class="fa fa-calendar" onclick= "$(\'#dyn' +
                    KeywordName +
                    '\').focus();" ></span></span></div>'
                htmlgenerate += '</div>'

                htmlgenerate += '<div class="col-md-2 col-xs-3 hide-mobile">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate += '<label>Age</label>'
                htmlgenerate += '</div>'
                htmlgenerate += '<div class="input-group age">'
                htmlgenerate +=
                    '<span class="input-group-addon" id="lbldyn' +
                    KeywordName +
                    '"></span>'
                htmlgenerate += '</div>'
                htmlgenerate += '</div></div></div></div>'

                sourcetype.push({
                    key: '@' + KeywordName,
                    ctrl: 'dyn' + KeywordName,
                    type: 'Text',
                })
            } else if (FieldType.toUpperCase() == 'DATE') {
                htmlgenerate +=
                    '<div class="col-lg-6 col-md-6 col-xs-12 dynLeftAlign"  data-key="' +
                    json[i].KeywordName +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate +=
                    '<div class="label_input labelHeight labelGapMT">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                //var selvalue = FetchSolutionData("@" + KeywordName);
                //if (selvalue != "ITS NOT FOUND") {
                //	htmlgenerate += '<input type="text" value="' + selvalue + '" style="width: 90%;float: left;" class="dynDate dynDOB DOB form-control required err' + KeywordName.toUpperCase() + '" id="dyn' + KeywordName + '" onchange="ChangeDate(this.id);" />';
                //}
                //else {
                htmlgenerate +=
                    '<input type="text" style="width: 90%;float: left;" class="dynDate dynDOB DOB mb-3 form-control required err' +
                    KeywordName.toUpperCase() +
                    '" id="dyn' +
                    KeywordName +
                    '" onchange="ChangeDate(this.id);" data-bs-toggle="tooltip" title="' +
                    $.trim(json[i].HelpText) +
                    '"/>'
                //}
                htmlgenerate +=
                    '<span class="input-group-addon" style="width: 10%;float: left;padding: 5.5px;"><span class="fa fa-calendar" onclick= "$(\'#dyn' +
                    KeywordName +
                    '\').focus();" ></span></span></div>'
                htmlgenerate += '</div>'

                sourcetype.push({
                    key: '@' + KeywordName,
                    ctrl: 'dyn' + KeywordName,
                    type: 'Text',
                })
            } else if (FieldType.toUpperCase() == 'NUMBER') {
                // FieldType is Number
                //setTimeout(function () {
                if (reverseCalFlag == true) {
                    htmlgenerate +=
                        '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 p-0 "  data-key="' +
                        json[i].KeywordName +
                        '">'
                    //htmlgenerate += '<div class="form-control-dynamic chkboxheight FieldAlign">';
                    htmlgenerate +=
                        '<div class="form-control-dynamic chkboxheight m-b-0Field">'
                    htmlgenerate += '<div class="label_input labelHeight  ">'
                    htmlgenerate += '<div class="hidden-side-label"></div>'
                    htmlgenerate +=
                        '<label class="autoalign title-field m-b-0-5">' +
                        FieldCaption +
                        '</label>'
                    htmlgenerate += '</div>'
                    htmlgenerate +=
                        '<div class="col-lg-12 col-xs-12 text-center product-input d-flex" style=""><span class="fa fa-inr rupee rupee"></span><input type="number" class="form-control tooltips required dynamic_number err' +
                        KeywordName.toUpperCase() +
                        '" id="dyn' +
                        KeywordName +
                        '" data-bs-toggle="tooltip" title="' +
                        $.trim(json[i].HelpText) +
                        '"/></div>'
                    htmlgenerate += '</div>'
                    htmlgenerate += '</div>'
                } else {
                    if (
                        $('#hdProductid').val() == '12057' &&
                        extrakwds.includes(json[i].KeywordName)
                    ) {
                        htmlgenerate +=
                            '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 p-0 hide ' +
                            KeywordName +
                            '" data-key="' +
                            json[i].KeywordName +
                            '">'
                    } else
                        htmlgenerate +=
                            '<div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 dynLeftAlign mb-3 p-0 "  data-key="' +
                            json[i].KeywordName +
                            '">'

                    htmlgenerate +=
                        '<div class="form-control-dynamic chkboxheight m-b-0Field">'
                    htmlgenerate += '<div class="label_input labelHeight  ">'
                    htmlgenerate += '<div class="hidden-side-label"></div>'
                    htmlgenerate +=
                        '<label class="autoalign title-field m-b-0-5">' +
                        FieldCaption +
                        '</label>'
                    htmlgenerate += '</div>'
                    if (
                        ($('#hdProductid').val() == '12057' &&
                            extrakwds.includes(json[i].KeywordName)) ||
                        underwritingkwds.includes(json[i].KeywordName)
                    ) {
                        htmlgenerate +=
                            '<div class="col-lg-12 col-xs-12 text-center product-input d-flex" style=""><span class="fa fa-inr rupee rupee"></span><input type="text" name="number" class="form-control tooltips required dynamic_number err' +
                            KeywordName.toUpperCase() +
                            '" id="dyn' +
                            KeywordName +
                            '" data-bs-toggle="tooltip" title="' +
                            $.trim(json[i].HelpText) +
                            '"/></div>'
                    } else
                        htmlgenerate +=
                            '<div class="col-lg-12 col-xs-12 text-center product-input d-flex" style=""><span class="fa fa-inr rupee rupee"></span><input type="number" class="form-control tooltips required dynamic_number err' +
                            KeywordName.toUpperCase() +
                            '" id="dyn' +
                            KeywordName +
                            '" data-bs-toggle="tooltip" title="' +
                            $.trim(json[i].HelpText) +
                            '"/></div>'

                    htmlgenerate += '</div>'
                    htmlgenerate += '</div>'
                }
                //}, 500);
            } else if (FieldType.toUpperCase() == 'TOGGLE') {
                // FieldType is Checkbox
                htmlgenerate +=
                    '<div class="col-lg-6  col-12 form-control-dynamic form-control-mob mb-3 " data-key="' +
                    json[i].KeywordName +
                    '">'
                htmlgenerate += '<div class="row">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field m-b-0-5">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                htmlgenerate +=
                    '<div class="col-lg-6 col-6 pl-0"><input type="radio" class="dynamic_toggle err' +
                    KeywordName.toUpperCase() +
                    '" id="dyn' +
                    KeywordName +
                    '" /></div>'
                htmlgenerate += '</div>'
                htmlgenerate += '</div>'
            } else {
                htmlgenerate +=
                    '<div class="col-lg-6 col-md-3 col-xs-12 dynLeftAlign mb-3"  data-key="' +
                    json[i].KeywordName +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate += '<div class="label_input labelHeight">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate +=
                    '<label class="autoalign title-field m-b-0-5">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                //var selvalue = FetchSolutionData("@" + KeywordName);
                if (KeywordName == 'Health_extra') {
                    if (selvalue != 'ITS NOT FOUND') {
                        htmlgenerate +=
                            '<input type="text" placeholder="' +
                            FieldCaption +
                            '" value="' +
                            selvalue +
                            '" class="form-control required err' +
                            KeywordName.toUpperCase() +
                            '" onkeypress="return isNumberValidate(event)" id="dyn' +
                            KeywordName +
                            '" data-bs-toggle="tooltip" title="' +
                            $.trim(json[i].HelpText) +
                            '"/>'
                    } else {
                        htmlgenerate +=
                            '<div class="product-input d-flex"><span class="fa fa-inr rupee"></span><input type="text" placeholder="' +
                            FieldCaption +
                            '" value="" class="form-control required  err' +
                            KeywordName.toUpperCase() +
                            '" id="dyn' +
                            KeywordName +
                            '" onkeypress="return isNumberValidate(event)" data-bs-toggle="tooltip" title="' +
                            $.trim(json[i].HelpText) +
                            '"/></div>'
                        //htmlgenerate += '<div class="product-input mb-3 d-flex"><span class="fa fa-inr rupee"></span><input type="text" placeholder="' + FieldCaption + '" value="" class="form-control required err' + KeywordName.toUpperCase() + '" id="dyn' + KeywordName + '" onkeypress="return isNumberValidate(event)" data-bs-toggle="tooltip" title="' + $.trim(json[i].HelpText) +'"/></div>';
                    }
                } else {
                    //if (selvalue != "ITS NOT FOUND") {
                    //	htmlgenerate += '<input type="text" placeholder="' + FieldCaption + '" value="' + selvalue + '" class="form-control required err' + KeywordName.toUpperCase() + '" id="dyn' + KeywordName + '" />';
                    //}
                    //else {
                    htmlgenerate +=
                        '<div class="product-input d-flex"><span class="fa fa-inr rupee"></span><input type="text"  placeholder="' +
                        FieldCaption +
                        '" value="" class="form-control  required err' +
                        KeywordName.toUpperCase() +
                        '" id="dyn' +
                        KeywordName +
                        '" /></div>'
                    //htmlgenerate += '<div class="product-input mb-3 d-flex"><span class="fa fa-inr rupee"></span><input type="text" placeholder="' + FieldCaption + '" value="" class="form-control required err' + KeywordName.toUpperCase() + '" id="dyn' + KeywordName + '" /></div>';
                    //}
                    htmlgenerate +=
                        '<span id="wtxt' +
                        KeywordName.toUpperCase() +
                        '" class="amount_word"></span>'
                }

                htmlgenerate += '</div></div>'
                sourcetype.push({
                    key: '@' + KeywordName,
                    ctrl: 'dyn' + KeywordName,
                    type: 'Text',
                })
            }

            arrParam.push(KeywordName)
            j++
        } else {
            $('.' + KeywordName).html(FieldCaption)
        }
        $('[data-bs-toggle="tooltip"]').tooltip()
    }

    $('#dynamiccontrol').append(htmlgenerate) // Append Dynamic Controls HTML in dynamic Control Div
    //for health extra rs symbol
    $("div[data-key='@Health_extra']").find('span').addClass('hide')
    $("div[data-key='@Health_extra']").find('input').removeAttr('style')
    //for Extra Mortality Rate (%) rs symbol
    $("div[data-key='@emr_rate']").find('span').addClass('hide')
    $("div[data-key='@emr_rate']").find('input').removeAttr('style')
    $("div[data-key='@Extra_Morbidity']").find('span').addClass('hide')
    $("div[data-key='@Extra_Morbidity']").find('input').removeAttr('style')
    //for SA Multiplier rs symbol
    $("div[data-key='@PR_SAMF']").find('span').addClass('hide')
    $("div[data-key='@PR_SAMF']").find('input').removeAttr('style')

    $('#dynemr_rate, #dynExtra_Morbidity').keypress(function (event) {
        return isNumber(event, this)
    })
    if (sourcetype.length > 0) {
        for (var i = 0; i < sourcetype.length; i++) {
            FetchSourceData(
                sourcetype[i].key,
                sourcetype[i].ctrl,
                sourcetype[i].type
            ) // Fetch Data from Source Type
        }
    }

    for (var ii = 0; ii < listval.Values.length; ii++) {
        // Iterate ListVal and render according field
        var ddl =
            'ddl' + listval.Values[ii].Keyword.toUpperCase().replace('@', '')

        if (!(typeof $('#' + ddl).val() === 'undefined')) {
            $('#' + ddl)
                .find('option')
                .remove()
                .end()
            htmlgenerate = ''
            var args = listval.Values[ii].valuePair
            htmlgenerate += '<option value="-1">--Select--</option>'
            for (var key in args) {
                if (args.hasOwnProperty(key)) {
                    htmlgenerate +=
                        '<option value="' + key + '">' + args[key] + '</option>'
                }
            }
            $('#' + ddl).append(htmlgenerate)

            //var selvalue = FetchSolutionData("@" + listval.Values[ii].Keyword.toUpperCase().replace("@", ''));
            //if (selvalue != "ITS NOT FOUND") { $('#' + ddl).val(selvalue); };

            //FetchSourceData("@" + listval.Values[ii].Keyword.toUpperCase().replace("@", ''), ddl, "DropDown");
        }
    }
    $('#ddlLI_GENDER')
        .find('option:contains(' + genderselected + ')')
        .attr('selected', 'selected')
    $('#lifedisplaygender').html($('#ddlLI_GENDER option:selected').text())
}
// Load Products Funds
function LoadFundValue() {
    var ProdId = $('#hdProductid').val()
    var json = Masters[0].Funds
    $('#fundDiv').html('')
    var firstId = ''
    if (json.length > 0) {
        $('#fund-choice').css('display', 'block')
        hdRiderTr = true
        $('.partialWithdraw').css('display', 'none')
        firstId = 'fundPer' + json[0].FundId
        for (var fv in json) {
            var perc = ''
            var FundPer = FetchSolutionData('@FundPer' + (Number(fv) + 1))
            if (FundPer !== 'ITS NOT FOUND') perc = FundPer

            var sclass = 'SFund' + json[fv].FundId
            if (ProdId == 12006 || ParentProductID == 12010) {
                var htmlgenerate = ''

                htmlgenerate =
                    "<div class='fund-name col-lg-12 col-md-12 col-xs-12 noPadding " +
                    sclass +
                    "'>"
                htmlgenerate +=
                    "<table class='table table-bordered' style=' margin-bottom: 0px !important;'><tr class='row'><td style='width: 33.33%;'><div class='col-lg-12 col-md-4 col-xs-9 text-center' style='padding: 0;'><span class=" +
                    'Spantext' +
                    json[fv].FundId +
                    ' >' +
                    json[fv].FundName +
                    '</span></div></td>'
                htmlgenerate +=
                    '<td style="width:33.33%;"><div class="input-fund col-lg-12 col-md-4 col-xs-12 text-center" style="padding:0px;" datafundid=' +
                    json[fv].FundId +
                    ' id="' +
                    sclass +
                    '"><input type="number" step="any" style="height: 30px !important;width: 60%;margin: auto;" class=" text-center form-control DynWidth FundValueDropDwn" onchange="calcTotalFund(this)" datafundid="' +
                    json[fv].FundId +
                    '" datafundname="' +
                    json[fv].FundName +
                    '"  id="fundPer' +
                    json[fv].FundId +
                    '" ><span onclick="openTransferMoadl(this ,' +
                    json[fv].FundId +
                    ')" class="HideTransferIcon" name="' +
                    sclass +
                    '" style = "display:none;margin-left: 10px;font-size: 16px;cursor: pointer;" data-toggle="tooltip" title="Transfer Fund"> <i class="fa fa-exchange"></i></span></div></td>'
                htmlgenerate +=
                    '<td style="width:33.33%;"><div class="col-lg-12 col-md-4 col-xs-9 text-center" style="padding: 0;"><span class="SFINCode" style="word-break: break-all;">' +
                    json[fv].FundUIN +
                    '</span></div></td></tr>'
                htmlgenerate +=
                    "<div class='col-lg-12 col-md-12 col-xs-12'></div></div>"
            } else {
                var htmlgenerate = ''
                htmlgenerate =
                    "<div class='fund-name col-lg-12 col-md-12 col-xs-12 noPadding " +
                    sclass +
                    "'>"
                htmlgenerate +=
                    "<table class='table table-bordered' style='margin-bottom: 0px !important;'><tr class='row'><td style='width:33.33%;'><div class='col-lg-12 col-md-4 col-xs-9 text-center' style='padding: 0;'><span class=" +
                    'Spantext' +
                    json[fv].FundId +
                    ' >' +
                    json[fv].FundName +
                    '</span></div></td>'
                htmlgenerate +=
                    '<td style="width:33.33%;"><div class="input-fund col-lg-12 col-md-4 col-xs-12 text-center" style="padding:0px;" datafundid=' +
                    json[fv].FundId +
                    ' id="' +
                    sclass +
                    '"><input type="number" step="any" style="height: 30px !important;width: 60%;margin: auto;" class=" text-center form-control DynWidth FundValueDropDwn" onchange="calcTotalFund(this)" datafundid="' +
                    json[fv].FundId +
                    '" datafundname="' +
                    json[fv].FundName +
                    '"  id="fundPer' +
                    json[fv].FundId +
                    '" ><span onclick="openTransferMoadl(this ,' +
                    json[fv].FundId +
                    ')" class="HideTransferIcon" name="' +
                    sclass +
                    '" style = "display:none;margin-left: 10px;font-size: 16px;cursor: pointer;" data-toggle="tooltip" title="Transfer Fund"> <i class="fa fa-exchange"></i></span></div></td>'
                htmlgenerate +=
                    '<td style="width:33.33%;"><div class="col-lg-12 col-md-4 col-xs-9 text-center" style="padding: 0;"><span class="SFINCode" style="word-break: break-all;">' +
                    json[fv].FundUIN +
                    '</span></div></td></tr>'
                htmlgenerate +=
                    "<div class='col-lg-12 col-md-12 col-xs-12'></div></div>"
            }

            if (FundPer !== 'ITS NOT FOUND')
                firstId = 'fundPer' + json[fv].FundId
            $('#fundDiv').append(htmlgenerate)

            FetchSourceData(
                '@FundPer' + (Number(fv) + 1),
                'fundPer' + json[fv].FundId,
                'DropDown'
            )
        }
        calcTotalFund(firstId) // Calculate Fund Total with this Function
    } else {
        $('#fund-choice').css('display', 'none')
        $('.partialWithdraw').css('display', 'none')
    }
}

function calcTotalFund(id) {
    var fundVal = $(id).val()
    var ProdIdFund = $('#hdProductid').val()
    //var fundVal = $(id).find("option:selected").val();
    //alert(ProdIdFund);

    $(id).siblings().css({ 'pointer-events': 'inherit', opacity: '1' })
    var clickModal = $(id).siblings().attr('name')
    var TotalPer = 0
    var TotalPer_3 = 0
    var fdVal = fundVal == '' ? 0 : Number(fundVal)
    $(id).removeClass('errorinputbox')
    $(id).removeClass('errorInput')
    $(id).removeAttr('title')
    $(id).removeAttr('data-toggle')
    $(id).removeAttr('data-original-title')
    if (ProdIdFund == '12025' || ProdIdFund == '12057') {
        var txtCount = $('#fund-choice table tr td input').filter(
            function (idx, element) {
                return $(this).val() != ''
            }
        ).length
        if (txtCount > 10) {
            alert('Maximum 10 Funds allowed')
            $(id).val('')
        }
    }
    if (ProdIdFund != '12025' && ProdIdFund != '12057') {
        if (Number(fundVal) < 20) {
            alert('Minimum fund value is 20')
            $(id).val('')
            //$('#'+id.id).addClass('errorInput');
            //ndPer1") {
            //if (Number(fundVal) < 50) {
            //    //$('#'+id.id).addClass('errorInput');
            //    alert("Minimum fund value for Protector II is 50");
            //    $(id).val('0');
            //}
        }
    }
    //}
    //if ($('#ddlFundStrategy').val() == "3") {

    //    if (Number(fundVal) < 20) {
    //        //$('#'+id.id).addClass('errorInput');
    //        alert("Minimum fund value is 20");
    //        $(id).val('0');
    //    }

    //}
    if (flag == false) {
        $('.FundValueDropDwn').each(function (e) {
            var fundPer = $(this).val()
            if (!$(this).parents('.FundChoise').hasClass('hide')) {
                if (fundPer != '') {
                    TotalPer = TotalPer + Number(fundPer)
                }
            }
        })
    } else if (flag == true) {
        $('.modal-body')
            .find('.FundValueDropDwn')
            .each(function (e) {
                var fundPer = $(this).val()
                if (!$(e).parents().find('.FundChoise ').hasClass('hide')) {
                    if (fundPer != '') {
                        TotalPer_3 = TotalPer_3 + Number(fundPer)
                    }
                }
            })
    }

    if (TotalPer > 100) {
        $('#totalFund').html(TotalPer + '%')
        $('#totalFund').addClass('fund_error')
        $('.fund_error_msg').removeClass('DisNoneMod').addClass('DisBlockerr ')
        $('#totalFund').css('color', '#DD4030')
    } else if (TotalPer < 100) {
        $('#totalFund').html(TotalPer + '%')
        $('#totalFund').addClass('fund_error')
        $('.fund_error_msg').html('Total must be 100%')
        $('.fund_error_msg').removeClass('DisNoneMod').addClass('DisBlockerr ')
        $(id).removeClass('fund_error')
        $(id).removeClass('errorInput')
        $(id).removeAttr('title')
        $('#totalFund').css('color', '#DD4030')
    } else if (TotalPer == 100) {
        $('#totalFund').html(TotalPer + '%')
        $('#totalFund').removeClass('fund_error')
        $('#totalFund').removeClass('errorInput')
        $('.fund_error_msg').removeClass('DisBlockerr ').addClass('DisNoneMod ')
        $('#totalFund').css('color', '#000')
    }
}

// Calculate Child
function calcChild(id) {
    var TotalPer = 0
    $(id).removeClass('errorinputbox')
    $(id).removeClass('errorInput')
    $(id).removeAttr('title')
    $(id).removeAttr('data-toggle')
    $(id).removeAttr('data-original-title')

    $('#childTbl')
        .find('.childFundSel')
        .each(function () {
            var fundPer = $(this).val()
            if (fundPer != '') {
                TotalPer = TotalPer + Number(fundPer)
            }
        })
    if (TotalPer > 100) {
        $('#totalChildFund').html(TotalPer + '%')
        $('#totalChildFund').addClass('fund_error')
        $('.childfund_error_msg').html('Total can not be greater than 100%')
    } else if (TotalPer < 100) {
        $('#totalChildFund').html(TotalPer + '%')
        $('#totalChildFund').removeClass('fund_error')
        $('.childfund_error_msg').html('')
        $(id).removeClass('fund_error')
        $(id).removeClass('errorInput')
        $(id).removeAttr('title')
    } else if (TotalPer == 100) {
        $('#totalChildFund').html(TotalPer + '%')
        $('#totalChildFund').removeClass('fund_error')
        $('#totalChildFund').removeClass('errorInput')
        $('.childfund_error_msg').html('')
    }
}
function FuddlFundStrategye() {
    $('#fund-choice table tr td input').each(function (e) {
        $(this).val('')
    })
    $('#totalFund').text('0%')
    $('#totalFund').css('color', '#DD4030')
    $('.fund_error_msg').addClass('DisBlockerr')
    var FundStrVal = $('#ddlFundStrategy').val()
    var ProdId = $('#hdProductid').val()
    if (ProdId == '12006') {
        if (FundStrVal == '3') {
            $('.SFund2').addClass('hide')
            $('.SFund3').addClass('hide')
            $('.SFund5').addClass('hide')
            $('.SFund6').addClass('hide')
        } else {
            $('.SFund2').removeClass('hide')
            $('.SFund3').removeClass('hide')
            $('.SFund5').removeClass('hide')
            $('.SFund6').removeClass('hide')
        }
    }
    if (ParentProductID == '12010') {
        if (FundStrVal == '2') {
            for (var i = 2; i <= 13; i++) {
                $('.SFund' + i).addClass('hide')
            }
        } else {
            for (var i = 2; i <= 13; i++) {
                $('.SFund' + i).removeClass('hide')
            }
        }
    }

    if (ProdId == '12025') {
        if (FundStrVal == '2') {
            for (var j = 2; j <= 13; j++) {
                $('.SFund' + j).addClass('hide')
            }
            //$('.SFund11').removeClass('hide');
        } else if (FundStrVal == '4') {
            for (var i = 2; i <= 10; i++) {
                $('.SFund' + i).addClass('hide')
            }

            $('.SFund11').removeClass('hide')
            $('.SFund12').addClass('hide')
            $('.SFund13').addClass('hide')
        } else {
            for (var i = 2; i <= 13; i++) {
                $('.SFund' + i).removeClass('hide')
            }
            //$('.SFund11').addClass('hide');
            //$('.SFund12').removeClass('hide');
            //$('.SFund13').removeClass('hide');
        }
    }
    if (ProdId == '12057') {
        if (FundStrVal == '2') {
            for (var j = 2; j <= 23; j++) {
                $('.SFund' + j).addClass('hide')
            }
            //$('.SFund11').removeClass('hide');
        } else if (FundStrVal == '3') {
            for (var i = 2; i <= 10; i++) {
                $('.SFund' + i).addClass('hide')
            }

            $('.SFund11').removeClass('hide')
            $('.SFund12').addClass('hide')
            $('.SFund13').addClass('hide')
            $('.SFund22').addClass('hide')
            $('.SFund23').addClass('hide')
        } else {
            for (var i = 2; i <= 23; i++) {
                $('.SFund' + i).removeClass('hide')
            }
            //$('.SFund11').addClass('hide');
            //$('.SFund12').removeClass('hide');
            //$('.SFund13').removeClass('hide');
        }
    }
}
// Bind Product Riders
function ShowRiders() {
    //debugger
    var json = Masters[0].RiderDetails
    $('#riders').empty()

    if (json.length > 0) {
        for (var i = 0; i < json.length; ++i) {
            var k = json[i]['ProductId']
            var v = json[i]['ProductName']

            var htmlgenerate = ''
            htmlgenerate +=
                "<div class='col-lg-12 col-xs-12  riderParentDiv flexDiv' >"
            if (json[i].Platform != 13) {
                htmlgenerate +=
                    "<div class='col-lg-12 col-xs-12 pb-3' style=''><div class='col-lg-12 col-md-12 col-xs-12 p-1 flexCol p-r-0 riderMobCss dynLeftAlign' >\
												<h4 class='subHeading subHeadingBlue MetLifeCircular-Normal fl_16 mt-3 mb-2'>\
													<input type='hidden' id='ageId" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdSeq" +
                    i +
                    "' value='" +
                    k +
                    "'/>\
													<input type='hidden' id='rMP" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rPT" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rPPT" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdTax" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdTax2" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdAnnPrem" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='ridername" +
                    k +
                    "' value='" +
                    v +
                    "'/>\
													<input type='hidden' id='rdrid" +
                    k +
                    "' value='" +
                    k +
                    "'/>\
													<span class='fl_16 MetLifeCircular-Medium'>" +
                    v +
                    "</span>\
													<span id='rErr" +
                    k +
                    "'></span>\
												</h4>\
											</div>"
            } else {
                htmlgenerate +=
                    "<div class='col-lg-12 col-xs-12' style=''><div class='col-lg-12 col-md-12 col-xs-12 p-1 flexCol p-r-0 riderMobCss dynLeftAlign' style='border-right: 1px solid #f5f4f4;'>\
												<h4 class='subHeading subHeadingBlue f-12'>\
													<input class='errRD_SA" +
                    k +
                    "' type='checkbox' id='chkWOP" +
                    k +
                    "' onchange='showOptCtrl(this)' style='vertical-align: sub;' />\
													<input type='hidden' id='ageId$" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdSeq" +
                    i +
                    "' value='" +
                    k +
                    "'/>\
													<input type='hidden' id='rMP" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rPT" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rPPT" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdTax" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdTax2" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='rdAnnPrem" +
                    k +
                    "' value=''/>\
													<input type='hidden' id='ridername" +
                    k +
                    "' value='" +
                    v +
                    "'/>\
													<input type='hidden' id='rdrid" +
                    k +
                    "' value='" +
                    k +
                    "'/>\
													<label for='chkWOP" +
                    k +
                    "'>" +
                    v +
                    "</label>\
													<span id='rErr" +
                    k +
                    "'></span>\
												</h4>\
											</div>"
            }

            htmlgenerate +=
                "<div class='col-lg-12 col-md-12 col-xs-12 p-1 p-l-0 p-r-0 row'>"
            htmlgenerate +=
                "<div class='col-lg-4 col-md-4 col-sm-4 col-xs-4 p-0 dynLeftAlign'>\
											<div class='form-control-dynamic'>\
												<input type='text' name='number' placeholder='Sum Assured' onkeyup='ChangeToComma(this,event);' id='rSA" +
                k +
                "' value='' class='form-control table_select NotoSans-Regular fl_14 ' onchange='addRequired(this)' " +
                (json[i].Platform == 13 ? 'disabled="disabled"' : '') +
                " />\
											</div>\
                                            <div class='riderErrMsg pt-3' id='err_rSA_" +
                k +
                "'></div>\
										</div>"

            htmlgenerate +=
                "<div class='col-lg-4 col-md-4 col-sm-4 col-xs-4 p-r-0 dynLeftAlign p-m-0 m-t-m-1' id='divRDPT_" +
                k +
                "' style='display: none;'>\
											<div class='form-control-dynamic'>\
												<select id='RDPT_" +
                k +
                "' onchange='GetRDPPTList(" +
                k +
                ",this.options[this.selectedIndex].value);' class='form-control NotoSans-Regular fl_14' style='width:100%;'> </select>\
											</div>\
                                            <div class='riderErrMsg pt-3' id='err_RDPT_" +
                k +
                "'></div>\
										</div>"
            htmlgenerate +=
                "<div class='col-lg-4 col-md-4 col-sm-4 col-xs-4 p-r-0 dynLeftAlign p-m-0 m-t-m-1' id='divRDPPT_" +
                k +
                "' style='display: none;'>\
											<div class='form-control-dynamic'>\
												<select id='RDPPT_" +
                k +
                "' class='form-control NotoSans-Regular fl_14' onselect='addRequired(this)' style='width:100%;'> </select>\
											</div>\
                                            <div class='riderErrMsg pt-3' id='err_RDPPT_" +
                k +
                "'></div>\
										</div>"

            htmlgenerate +=
                "<div class='col-md-4 col-sm-4 col-xs-4 p-m-0 m-t-m-1' id='dynamiccontrol_" +
                k +
                "'></div>"
            htmlgenerate += "<div id='optionDiv_" + k + "'></div>"
            htmlgenerate += "<div id='underwritingcontrol_" + k + "'></div>"
            htmlgenerate +=
                "<div class='row p-0 rdErr' id='err_" + k + "'></div>"
            htmlgenerate += '</div></div>'
            $('#riders').append(htmlgenerate)
            fetch(k, json[i].Platform)

            $('#rid_section').css('display', 'block')
            $('.NumTwoHideR').css('display', 'block')
        }

        for (var i = 0; i < json.length; ++i) {
            //selvalue = FetchSolutionData("@RIDERID" + (i + 1));
            //if (selvalue === "ITS NOT FOUND") {
            //	continue;
            //}
            //for (var j = 0; j < json.length; j++) {
            //	if ($("#rdrid" + j).val() == selvalue) {
            //		//selvalue = FetchSolutionData("@RIDERSA" + (i + 1));
            //		if (selvalue === "ITS NOT FOUND") {
            //			break;
            //		}
            //		$("#rSA" + j).val(selvalue);
            //		$("#rSA" + j).trigger("keyup");
            //	}
            //}
        }
    } else {
        $('#rid_section').css('display', 'none')
        $('.NumTwoHideR').css('display', 'none')
    }
}
// Get parameter Value from url
function getParameterByName(name, url) {
    if (!url) url = window.location.href
    url = url.toUpperCase()
    name = name.toUpperCase()
    name = name.replace(/[\[\]]/g, '\\$&')
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url)
    if (!results) return null
    if (!results[2]) return ''
    return decodeURIComponent(results[2].replace(/\+/g, ' '))
}
// Load Existing values of Product
function LoadValues() {
    var selvalue = ''
    var i = 0
    while (true) {
        var ddlopt = $('#ddlOpt' + i)
        if (typeof $('#ddlOpt' + i).val() === 'undefined') {
            break
        }

        //selvalue = FetchSolutionData("@DISPLAY_PR_OPTION_" + (i + 1));
        var dlProd = $('#ddlOpt' + i)

        //if (selvalue != "ITS NOT FOUND") {
        //	if ($(dlProd).find("option:contains(" + selvalue + ")").length > 0) {
        //		$(dlProd).find("option:contains(" + selvalue + ")").attr('selected', 'selected');
        //		dlProd.trigger("change");
        //	}
        //}
        //else {
        //	selvalue = FetchDefaultOption(i + 1);
        //	var dlProd = $('#ddlOpt' + i);
        //	if ($(dlProd).find("option[value='" + selvalue + "']").length) {
        //		$(dlProd).val(selvalue);
        //		dlProd.trigger("change");
        //		$("#divoption" + i).hide();
        //	}
        //}
        //FetchSourceData("@PR_OPTION_" + (i + 1), 'ddlOpt' + i, 'DropwDown');
        //selvalue = FetchSolutionData("@OPTION_VALUE_" + (i + 1));
        //if (selvalue != "ITS NOT FOUND") {
        //	$('#txtOption' + i).val(selvalue);
        //}
        //FetchSourceData("@OPTION_VALUE_" + (i + 1), 'txtOption' + i, 'Text');
        i++
    }
}
// Load Products Fund Strategy
function LoadFundStrategy() {
    var json = Masters[0].FundStrategy
    $('#ddlFundStrategy').html('')
    var firstId = ''

    if (json.length > 1) {
        $('#divFundStrategyId').css('display', 'block')
        for (var i in json) {
            $('#ddlFundStrategy').append(
                '<option ' +
                    (json[i]['IsInput'] == 'true' ? 'selected' : '') +
                    " data-IsInput='" +
                    json[i]['IsInput'] +
                    "' value='" +
                    json[i]['StrategyId'] +
                    "'>" +
                    json[i]['StrategyName'] +
                    '</option>'
            )
        }

        $('#ddlFundStrategy').trigger('change')
        $('#ddlFundStrategy').trigger('change')
        //$('#ddlFundStrategy').select2().trigger('change');
    } else {
        $('#divFundStrategyId').css('display', 'none')
    }
}
function BindDefaultValue() {
    if (ParentProductID == 12022) {
        if (
            $('#ddlOpt0').length &&
            $('#ddlOpt0').is(':visible') &&
            ($('#ddlOpt0').val() == '-1' || $('#ddlOpt0').val() == '')
        ) {
            $('#ddlOpt0 option:selected').removeAttr('selected')
            $('#ddlOpt0').find('option[value=1]').prop('selected', 'selected')
            $('#ddlOpt0').trigger('change').attr('disabled', 'disabled')
            //$("#ddlOpt0").select2().trigger('change').attr('disabled', 'disabled');
        }
        if (
            $('#txtOption0').length &&
            $('#txtOption0').is(':visible') &&
            $('#txtOption0').val() == ''
        ) {
            $('#txtOption0').val('2500000').attr('disabled', 'disabled')
        }
        if (
            $('#ddlOpt1').length &&
            $('#ddlOpt1').is(':visible') &&
            ($('#ddlOpt1').val() == '-1' ||
                $('#ddlOpt1').val() == '' ||
                !$('#ddlOpt1').prop('disabled'))
        ) {
            $('#ddlOpt1 option:selected').removeAttr('selected')
            $('#ddlOpt1').find('option[value=5]').prop('selected', 'selected')
            $('#ddlOpt1').trigger('change').attr('disabled', 'disabled')
            //$("#ddlOpt1").select2().trigger('change').attr('disabled', 'disabled');
        }
    }

    if (ProductId == 14005 || ProductId == 12077) {
        //for Aajeevan
        if (
            $('#ddlOpt0').length &&
            $('#ddlOpt0').is(':visible') &&
            ($('#ddlOpt0').val() == '-1' || $('#ddlOpt0').val() == '')
        ) {
            $('#ddlOpt0 option:selected').removeAttr('selected')
            $('#ddlOpt0').find('option[value=1]').prop('selected', 'selected')
            $('#ddlOpt0')
                .select2()
                .trigger('change')
                .attr('disabled', 'disabled')
        }
    }

    if (ParentProductID == 12008) {
        //for immediate annuityplan and NPS=true
        var result = getParameterByName('NPS', $('#hdnurl').val())
        if (result != null && result == 'TRUE') {
            //annuity option
            $("#ddlOpt1 option[value='14']").attr('selected', 'selected')
            if (!$('#ddlOpt1').is(':disabled'))
                $('#ddlOpt1').prop('disabled', 'disabled').trigger('change')
        }
    }
    if (ParentProductID == 12059) {
        //for GAIN plan
        var result = getParameterByName('disabled', $('#hdnurl').val())
        if (result != null && result == 'TRUE') {
            $('#drdSelectPlan').prop('disabled', 'disabled')
        }
    }
}
// Load Data From Query String
function LoadQueryData() {
    var result

    result = getParameterByName('LAFIRSTN', $('#hdnurl').val())
    if (result != null && result != '') {
        $('#txtLifeAssuredFirstName').val(result).attr('disabled', 'disabled')
    }

    result = getParameterByName('LALASTN', $('#hdnurl').val())
    if (result != null && result != '') {
        $('#txtLifeAssuredLastName').val(result).attr('disabled', 'disabled')
    }

    result = getParameterByName('LAGENDER', $('#hdnurl').val())
    if (result != null && result != '' && result != '-1') {
        $('#ddlLI_GENDER option:selected').removeAttr('selected')
        $('#ddlLI_GENDER')
            .find('option[value=' + result + ']')
            .prop('selected', 'selected')
        $('#ddlLI_GENDER').trigger('change').prop('disabled', 'disabled')
    }

    result = getParameterByName('LADOB', $('#hdnurl').val())
    if (result != null) {
        var DOB = moment(result, 'DD-MMM-YYYY').format('DD MMM YYYY')
        $('#txtAge').datepicker()
        $('#txtAge').datepicker('setDate', new Date(DOB))
        $('#txtAge').val(DOB).trigger('change').prop('disabled', 'disabled')
        $('#DOBSpan').css('pointer-events', 'none')
    }

    result = getParameterByName('PRSatus', $('#hdnurl').val())
    if (result != null && result != '') {
        if (result.toUpperCase() === 'Y') {
            if ($('#ProOption').is(':visible') == true) {
                $('#check_yes').trigger('click')
            }
            $('#proposer_details').addClass('hide')
        } else {
            if ($('#ProOption').is(':visible') == true) {
                $('#check_no').trigger('click')
            }
            $('#proposer_details').removeClass('hide')
        }
    }
    result = getParameterByName('flag1', $('#hdnurl').val())
    if (result != null && result == '1') {
        $('#ProHeadingGoal').addClass('hide')
        $('#ProOption').addClass('hide')
        $('#check_yes').trigger('click')
        $('#proposer_details').addClass('hide')
    }

    result = getParameterByName('PRFIRSTN', $('#hdnurl').val())
    if (result != null && result != '') {
        $('#txtProposerFirstName').val(result).attr('disabled', 'disabled')
    }

    result = getParameterByName('PRLASTN', $('#hdnurl').val())
    if (result != null && result != '') {
        $('#txtProposerLastName').val(result).attr('disabled', 'disabled')
    }

    result = getParameterByName('PRGender', $('#hdnurl').val())
    if (result != null && result != '' && result != '-1') {
        $('#ddlPROPOSER_GENDER option:selected').removeAttr('selected')
        $('#ddlPROPOSER_GENDER')
            .find('option[value=' + result + ']')
            .prop('selected', 'selected')
        $('#ddlPROPOSER_GENDER').trigger('change').prop('disabled', 'disabled')
    }

    result = getParameterByName('PRDOB', $('#hdnurl').val())
    if (result != null && result != '') {
        var DOB = moment(result, 'DD/MM/YYYY').format('DD MMM YYYY')
        $('#txtProposerDOB').datepicker()
        $('#txtProposerDOB').datepicker('setDate', new Date(DOB))
        $('#txtProposerDOB')
            .val(DOB)
            .trigger('change')
            .prop('disabled', 'disabled')
        $('#DOBSpan').css('pointer-events', 'none')
    }
    result = getParameterByName('PINCODE', $('#hdnurl').val())
    if (result != null && result != '') {
        $('#PinCode').val(result).trigger('change').attr('disabled', 'disabled')
    }

    var id = $('#hdProductid').val()
    if (id == 12063) {
        // if NPS=true, and product immediate annuity
        result = getParameterByName('NPS', $('#hdnurl').val())
        if (result != null && result == 'TRUE') {
            $('#rd1EMP_DISCOUNT').attr('checked', 'checked') //employee discount div will be hidden.
            $('#empdis').addClass('d-none')
            /*$("#dynPR_CHANNEL option[value='15']").attr("selected", "selected");*/ //channel is default selected to NPS
            $("#dynPR_CHANNEL option[value='15']")
                .attr('selected', 'selected')
                .trigger('change')
            $('#dynPR_CHANNEL').prop('disabled', 'disabled')

            $("#ddlOpt0 option[value='3']").hide() //extra options in annuity option dropdwon are hidden
            $("#ddlOpt0 option[value='4']").hide()
            $("#ddlOpt0 option[value='5']").hide()
            $("#ddlOpt0 option[value='6']").hide()
            $("#ddlOpt0 option[value='7']").hide()
            $("#ddlOpt0 option[value='8']").hide()
            $("#ddlOpt0 option[value='9']").hide()
            $("#ddlOpt0 option[value='12']").hide()
            $("#ddlOpt0 option[value='13']").hide()
        }
    }
    if (id == 12059) {
        //for GAIN plan
        result = getParameterByName('disabled', $('#hdnurl').val())
        if (result != null && result == 'TRUE') {
            $('#drdSelectPlan').prop('disabled', 'disabled')
        }
    }
}
// Load Products Channel
function LoadChannel() {
    var result = getParameterByName('channel', $('#hdnurl').val())
    if (result != null && result == '6') {
        $("#dynPR_CHANNEL option[value='6']")
            .attr('selected', 'selected')
            .trigger('change')
        $('#dynPR_CHANNEL').prop('disabled', 'disabled')
    } else if (
        $.trim($('#hdnChannel').val()) !== '' &&
        $("#dynPR_CHANNEL > option:contains('Online')").length > 0
    ) {
        $('#dynPR_CHANNEL option:selected').removeAttr('selected')
        $("#dynPR_CHANNEL > option:contains('Online')").prop(
            'selected',
            'selected'
        )
        $('#dynPR_CHANNEL').trigger('change').prop('disabled', '')
        $('#dynPR_CHANNEL').parents('[data-key="@PR_CHANNEL"]').show()
    } else {
        var SUBCID = getParameterByName('SUBCID', $('#hdnurl').val())
        var id = $('#hdProductid').val()

        $.ajax({
            type: 'POST',
            url: 'Input1.aspx/GetChannelID',
            data: "{ID:'" + id + "',SUBCID:'" + SUBCID + "'}",
            contentType: 'application/json; charset=utf-8',
            datatype: 'json',
            async: 'true',
            success: function (data) {
                var result = data.d
                if ($('#dynPR_CHANNEL').length) {
                    if (result != null) {
                        $('#dynPR_CHANNEL option:selected').removeAttr(
                            'selected'
                        )
                        $('#dynPR_CHANNEL')
                            .find('option[value=' + result + ']')
                            .prop('selected', 'selected')
                        $('#dynPR_CHANNEL')
                            .trigger('change')
                            .prop('disabled', '')
                        $('#dynPR_CHANNEL')
                            .parents('[data-key="@PR_CHANNEL"]')
                            .show()
                    }
                }
            },
            failure: function (data) {},
        })
    }
}
// Bind Product Reverse Calculation
function loadReverseCalc() {
    $('#switchDesign').hide()
    $('#ReverseDrpdwn').hide()

    if (Masters[0].ReverseCalcIO.length != 0) {
        reverseCalFlag = true
        var OutputKeys = Masters[0].ReverseCalcIO[0].Output.split(',')

        if (OutputKeys.length < 2) {
            $('#switchDesign').show()
            dynkeyInputName = Masters[0].ReverseCalcIO[0].Input // Get Input Key of reverse Calculation
            dynkeyOutputName = Masters[0].ReverseCalcIO[0].Output // Get Output Key of reverse Calculation
            var inputFieldCap = $.grep(
                Masters[0].DynamicKeywordList.Keywords,
                function (e, data) {
                    // Get Input Key Head Label
                    return e.KeywordName == dynkeyInputName
                }
            )[0].FieldCaption
            var outputFieldCap = $.grep(
                Masters[0].DynamicKeywordList.Keywords,
                function (e, data) {
                    // Get Output Key Head Label
                    return e.KeywordName == dynkeyOutputName
                }
            )[0].FieldCaption
            document.getElementById('leftDynField').innerHTML = inputFieldCap
            document.getElementById('rightDynField').innerHTML = outputFieldCap
            $('[data-key="' + dynkeyOutputName + '"]').removeAttr('class')
            if (
                $('[data-key="' + dynkeyOutputName + '"]').length > 1 &&
                $("#dynRenderField [data-key='" + dynkeyOutputName + "']")
                    .length > 0
            ) {
                $(
                    "#dynRenderField [data-key='" + dynkeyOutputName + "']"
                ).remove()
                $('[data-key="' + dynkeyOutputName + '"]').appendTo(
                    '#dynRenderField'
                )
            } else if (
                $('[data-key="' + dynkeyOutputName + '"]').length == 1 &&
                $("#dynRenderField [data-key='" + dynkeyOutputName + "']")
                    .length == 0
            ) {
                $('[data-key="' + dynkeyOutputName + '"]').appendTo(
                    '#dynRenderField'
                )
            } else {
            }
            $('#Premium').removeAttr('checked')
            $('#dynRenderField > div').hide()
            if (
                $("#dynRenderField [data-key='" + dynkeyInputName + "']")
                    .length > 0
            ) {
                $('#dynRenderField').show()
                $("#dynRenderField [data-key='" + dynkeyInputName + "']").show()
            } else {
                $('#dynRenderField').hide()
            }
        } else if (OutputKeys.length > 1) {
            $('#ReverseDrpdwn').show()
            $('#dynRenderField').show()
            dynkeyInputName = Masters[0].ReverseCalcIO[0].Input // Get Input Key of reverse Calculation
            var inputFieldCap = $.grep(
                Masters[0].DynamicKeywordList.Keywords,
                function (e, data) {
                    // Get Input Key Head Label
                    return e.KeywordName == dynkeyInputName
                }
            )[0].FieldCaption
            $('#ddlReverseDrpdwn').find('option').remove()
            var htmlgenerate = ''
            htmlgenerate +=
                '<option value=' +
                dynkeyInputName +
                '>' +
                inputFieldCap +
                '</option>'
            for (var i = 0; i < OutputKeys.length; i++) {
                var outputFieldCap = $.grep(
                    Masters[0].DynamicKeywordList.Keywords,
                    function (e, data) {
                        // Get Input Key Head Label
                        return e.KeywordName == OutputKeys[i]
                    }
                )[0].FieldCaption
                htmlgenerate +=
                    '<option value=' +
                    OutputKeys[i] +
                    '>' +
                    outputFieldCap +
                    '</option>'
                $('[data-key="' + OutputKeys[i] + '"]').removeAttr('class')
                $('[data-key="' + OutputKeys[i] + '"]').appendTo(
                    '#dynRenderField'
                )
            }
            $('#ddlReverseDrpdwn').append(htmlgenerate)
            ShowReverseCalcInputField()
        }
    } else {
        $('#switchDesign').hide()
        $('#dynRenderField').hide()
    }
}

function ShowReverseCalcInputField() {
    dynkeyInputName = Masters[0].ReverseCalcIO[0].Input // Get Input Key of reverse Calculation
    var OutputKeys = Masters[0].ReverseCalcIO[0].Output.split(',')
    $('[data-key="' + dynkeyInputName + '"]')
        .find('input')
        .val('0')
    $('[data-key="' + dynkeyInputName + '"]').hide()
    for (var i = 0; i < OutputKeys.length; i++) {
        $('[data-key="' + OutputKeys[i] + '"]')
            .find('input')
            .val('0')
        $('[data-key="' + OutputKeys[i] + '"]').hide()
    }
    $('[data-key="' + $('#ddlReverseDrpdwn').val() + '"]').show()
}

// Fill Solution Values
//function FillSolutionValues() {
//	//var selvalue = FetchSolutionData("@LI_ENTRY_AGE");
//	if (selvalue != "ITS NOT FOUND") {
//		var d = new Date($("#hdnFreezeDate").val());
//		var year = d.getFullYear() - Number(selvalue);
//		$("#txtAge").datepicker();
//		$("#txtAge").datepicker('setDate', new Date("01 Jan " + year));
//		$("#txtAge").val("01 Jan " + year);
//		$("#txtAge").trigger("change");
//	}

//	//var selvalue = FetchSolutionData("@LI_DOB");
//	if (selvalue != "ITS NOT FOUND") {
//		$("#txtAge").datepicker();
//		$("#txtAge").datepicker('setDate', selvalue);
//		$("#txtAge").trigger("change");
//	}

//	FetchSourceData("@LI_DOB", 'txtAge', "DOB");
//	FetchSourceData("@PROPOSER_DOB", 'txtProposerDOB', "DOB");

//	//selvalue = FetchSolutionData("@PR_ANNPREM");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtAP').filter(":visible:enabled").val(selvalue);
//		$('#txtAP').filter(":visible:enabled").trigger("blur");
//		$('#txtAP').focus();
//	}

//	FetchSourceData('@PR_ANNPREM', 'txtAP', "Text");

//	//selvalue = FetchSolutionData("@PR_MI");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtMI').filter(":visible:enabled").val(selvalue);
//		$('#txtMI').filter(":visible:enabled").trigger("blur");
//		$('#txtMI').focus();
//	}
//	FetchSourceData('@PR_MI', 'txtMI', "Text");

//	//selvalue = FetchSolutionData("@PR_SA");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtSA').filter(":visible:enabled").val(selvalue);
//		$('#txtSA').filter(":visible:enabled").trigger("blur");
//		$('#txtSA').focus();
//	}
//	FetchSourceData('@PR_SA', 'txtSA', "Text");

//	//selvalue = FetchSolutionData("@PR_SAMF");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtSAMF').filter(":visible:enabled").val(selvalue);
//		$('#txtSAMF').filter(":visible:enabled").trigger("blur");
//		$('#txtSAMF').focus();
//	}
//	FetchSourceData('@PR_SAMF', 'txtSAMF', "Text");

//	//selvalue = FetchSolutionData("@PR_ModalPrem");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtMP').filter(":visible:enabled").val(selvalue);
//		$('#txtMP').filter(":visible:enabled").trigger("blur");
//		$('#txtMP').focus();
//	}
//	FetchSourceData('@PR_ModalPrem', 'txtMP', "Text");

//	//selvalue = FetchSolutionData("@LI_NAME");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#txtLifeAssuredFirstName').val(selvalue.split('|')[0]);
//		$('#txtLifeAssuredLastName').val(selvalue.split('|')[1]);
//	}

//	//selvalue = FetchSolutionData("@SAMEPROPOSER");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#ddlLI_GENDER').val(selvalue);
//	}

//	FetchSourceData('@LI_NAME', 'txtLifeAssuredFirstName', "Text");

//	//selvalue = FetchSolutionData("@LI_GENDER");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#ddlLI_GENDER').val(selvalue);
//	}

//	FetchSourceData('@LI_GENDER', 'ddlLI_GENDER', "DropDown");

//	var sourceList = $.parseJSON($("#HdnSourceInput").val());
//	if ($(sourceList).length > 0) {
//		$.grep(sourceList, function (e) { return e.Keyword.toUpperCase() == '@AGENT_ID'; }).length > 0 ? $('#AgentId').css('display', 'block') : $('#AgentId').css('display', 'none');
//		$.grep(sourceList, function (e) { return e.Keyword.toUpperCase() == '@LI_MOBILENO'; }).length > 0 ? $('#EmailId').css('display', 'block') : $('#EmailId').css('display', 'none');
//		$.grep(sourceList, function (e) { return e.Keyword.toUpperCase() == '@LI_EMAILID'; }).length > 0 ? $('#MobileNo').css('display', 'block') : $('#MobileNo').css('display', 'none');
//	}

//	//selvalue = FetchSolutionData("@LI_EMAILID");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#EmailIdval').val(selvalue);
//	}

//	FetchSourceData('@LI_EMAILID', 'EmailIdval', "Text");

//	//selvalue = FetchSolutionData("@LI_MOBILENO");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#MobileNoval').val(selvalue);
//	}

//	FetchSourceData('@LI_MOBILENO', 'MobileNoval', "Text");

//	//selvalue = FetchSolutionData("@AGENT_ID");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#AgentIdval').val(selvalue);
//	}

//	FetchSourceData('@AGENT_ID', 'AgentIdval', "Text");

//	//selvalue = FetchSolutionData("@LI_STATE");
//	if (selvalue != "ITS NOT FOUND") {
//		$('#ddlState').val(selvalue);
//		$('#ddlState').trigger("change");
//	}

//	FetchSourceData('@LI_STATE', 'ddlState', "DropDown");

//	//selvalue = FetchSolutionData("@PWYear");
//	if (selvalue != "ITS NOT FOUND") {
//		var pwYear = selvalue.split(',');
//		var pwPer = "";
//		//selvalue = FetchSolutionData("@PWPercentage");
//		if (selvalue != "ITS NOT FOUND" && selvalue != '') {
//			pwPer = selvalue.split(',');

//			while (true) {
//				if (pwYear.length > 0 && pwPer.length > 0 && pwYear.length == pwPer.length) {
//					var idx = 0;
//					var fy = pwYear[idx];
//					var fp = pwPer[idx];
//					$('#sel1').val(fy);
//					$('#sel1').trigger('change');
//					$('#Per1').val(fp);
//					while (pwYear[idx] == fy && pwPer[idx] == fp) {
//						idx++;
//						fy++;
//					}
//					$('#sel2').val(fy - 1);
//					$('#sel2').trigger('change');
//					if (idx >= pwYear.length)
//						break;

//					var fy = pwYear[idx];
//					var fp = pwPer[idx];
//					$('#sel3').val(fy);
//					$('#sel3').trigger('change');
//					$('#Per2').val(fp);
//					while (pwYear[idx] == fy && pwPer[idx] == fp) {
//						idx++;
//						fy++;
//					}
//					$('#sel4').val(fy - 1);
//					$('#sel4').trigger('change');
//					if (idx >= pwYear.length)
//						break;

//					var fy = pwYear[idx];
//					var fp = pwPer[idx];
//					$('#sel5').val(fy);
//					$('#sel5').trigger('change');
//					$('#Per3').val(fp);
//					while (pwYear[idx] == fy && pwPer[idx] == fp) {
//						idx++;
//						fy++;
//					}
//					$('#sel6').val(fy - 1);
//					$('#sel6').trigger('change');
//					if (idx >= pwYear.length)
//						break;

//					var fy = pwYear[idx];
//					var fp = pwPer[idx];
//					$('#sel7').val(fy);
//					$('#sel7').trigger('change');
//					$('#Per4').val(fp);
//					while (pwYear[idx] == fy && pwPer[idx] == fp) {
//						idx++;
//						fy++;
//					}
//					$('#sel8').val(fy - 1);
//					$('#sel8').trigger('change');
//					if (idx >= pwYear.length)
//						break;

//					var fy = pwYear[idx];
//					var fp = pwPer[idx];
//					$('#sel9').val(fy);
//					$('#sel9').trigger('change');
//					$('#Per5').val(fp);
//					while (pwYear[idx] == fy && pwPer[idx] == fp) {
//						idx++;
//						fy++;
//					}
//					$('#sel10').val(fy - 1);
//					$('#sel10').trigger('change');
//					break;
//				}
//			}
//		}
//	}
//}
//Get Pt List
function GetPTList(id = 0) {
    if (!$('#txtPT').is(':hidden')) return

    //Filtering Options Selected before PT
    var optList = []
    var optionsBeforePT = []
    optionsBeforePT = $.grep(FieldsSequence, function (j) {
        return j.SequenceNo < ptSeq && j.FieldType.toUpperCase() == 'OPTION'
    })
        .map(function (a) {
            return eval([a.FieldId] - 1)
        })
        .map(function (val) {
            return {
                key: val,
                value: $('#ddlOpt' + val + ' option:selected').val(),
            }
        })
    optionsBeforePT = $.grep(optionsBeforePT, function (j) {
        return j.value != undefined
    }).map(function (a) {
        return { key: a.key, value: a.value }
    })
    optList = $.map(optionsBeforePT, function (val) {
        return val.value
    })

    var PtPptMaster = $.grep(Masters[0].PtPptMaster, function (e) {
        return e.PTDisplay != '999'
    })

    //Filtering JSON with PPT selected
    var PPTselected =
        $('#ddlPPT').val() == undefined || $('#ddlPPT').val() == '-1'
            ? 0
            : $('#ddlPPT').val()
    var json = $.grep(PtPptMaster, function (j) {
        return (
            j.PPTFormula === PPTselected ||
            j.PPTFormula === null ||
            j.PPTFormula === '' ||
            PPTselected == 0
        )
    })

    //Filtering JSON with OptionIdselected if OptionId passed in fieldsequencetable trigger
    if (id != undefined && id != 0 && id != '') {
        json = $.grep(PtPptMaster, function (j) {
            return j.OptionId == null || j.OptionId == id
        })
    }

    //Filtering JSON with option selected
    json = $.grep(PtPptMaster, function (j) {
        return (
            jQuery.inArray(String(j.OptionId), optList) !== -1 ||
            j.OptionId == null ||
            optList == undefined ||
            optList.length == 0
        )
    })

    //Filtering uniquevalues from ptpptmaster
    json = PtPptMaster.map(function (a) {
        return [a.PTFormula, a.PTDisplay]
    }).filter(function (value, index, self) {
        for (var idx = 0; idx < self.length; idx++) {
            if (value[0] === self[idx][0] && value[1] === self[idx][1]) {
                if (idx === index) return true
                else return false
            }
        }
        return false
    })

    json.sort(function (a, b) {
        if (isNaN(a[0]) || isNaN(b[0])) {
            return a[0] > b[0] ? 1 : -1
        }
        return a[0] - b[0]
    })

    //Filtering PTList for Aajeevan
    if ($('#hdProductid').val() == 14005 || $('#hdProductid').val() == 12077) {
        json = json.filter(function (el) {
            return el[1] != 'Whole Life'
        })
    }

    var dlProd = $('#ddlPT')
    $('#ddlPT').find('option').remove().end()
    var ptPptHelpText = Masters[0].DynamicKeywordList.Keywords
    for (var j = 0; j < ptPptHelpText.length; j++) {
        if (ptPptHelpText[j].KeywordName == '@PR_PT') {
            var ptHelpText = _.filter(ptPptHelpText, function (e) {
                return e.KeywordName == '@PR_PT'
            })[0].HelpText
            $(dlProd).attr('data-bs-toggle', 'tooltip')
            $(dlProd).attr('data-bs-original-title', $.trim(ptHelpText))
        } else if (ptPptHelpText[j].KeywordName == '@PR_PPT') {
            var pptHelpText = _.filter(ptPptHelpText, function (e) {
                return e.KeywordName == '@PR_PPT'
            })[0].HelpText
            $('#ddlPPT').attr('data-bs-toggle', 'tooltip')
            $('#ddlPPT').attr('data-bs-original-title', $.trim(pptHelpText))
        }
    }

    dlProd.append('<option value="-1" >--Select--</option>')
    for (var i = 0; i < json.length; ++i) {
        if (json.length == 1) {
            dlProd.append(
                "<option selected='selected' value='" +
                    json[i][0] +
                    "'>" +
                    json[i][1] +
                    '</option>'
            )
            $(dlProd).trigger('change')
            $(dlProd).trigger('change')
            //$(dlProd).select2().trigger('change');
        } else {
            dlProd.append(
                "<option value='" + json[i][0] + "'>" + json[i][1] + '</option>'
            )
        }
    }

    //$(dlProd).select2().trigger('change');
    //var selvalue = FetchSolutionData("@DISPLAY_PR_PT");
    //if (selvalue != "ITS NOT FOUND") {
    //	$(dlProd).find("option:contains(" + selvalue + ")").attr('selected', 'selected');
    //	$(dlProd).trigger("change");
    //	$(dlProd).select2().trigger('change');
    //}

    //FetchSourceData('@PR_PT', 'ddlPT', 'OptionText');
}

// Fetch Solution Data
function FetchSolutionData(keyword) {
    //if ($(BiData).length == 0)
    //	return "ITS NOT FOUND";
    //var kw = $.grep(BiData, function (e) { return e.PKey.toUpperCase() == keyword.toUpperCase(); });
    //if ($(kw).length == 0)
    //	return "ITS NOT FOUND";
    //var retvalue = kw[0].PValue;
    //var idx = BiData.indexOf(kw[0]);
    //if (idx != -1)
    //	BiData.splice(idx, 1);
    //return "Done";
    //return retvalue;
}
// Clear All Product related Fields
function ClearAll() {
    $('#divSummary').css('display', 'none')
    $('#showSummery').addClass('hide')

    $('#RenderHtmlOutput').html('')

    document.getElementById('txtAP').value = ''
    document.getElementById('txtMP').value = ''
    document.getElementById('txtMI').value = ''
    document.getElementById('txtSA').value = ''
    document.getElementById('txtSAMF').value = ''

    $('#ddlPT').find('option').remove().end()
    $('#ddlPPT').find('option').remove().end()
    $('#optionDiv').html('')
    $('#dynInput_Mode').find('option').remove().end()

    $('#listSA').find('option').remove().end()
    $('#listAP').find('option').remove().end()
    $('#listMP').find('option').remove().end()
    $('#listMI').find('option').remove().end()
    $('#wtxtSA').html('')
    $('#wtxtAP').html('')
    $('#wtxtMP').html('')
    $('#wtxtMI').html('')
}
// Load Save Benefit Illustration by sending BI Id
function LoadSavedBI(BiId) {
    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/LoadSavedBI',
        data: '{BiId:' + BiId + '}',
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            BiData = data.d.Params // Store Parameter in Global Variable
            BiMaster = data.d.Master // Store Master in Global Variable
            BiLoad = true
            $('#hdnBiId').val(BiId)
            $('#hdProductid').val(BiMaster.ProductId)
            $('#' + BiMaster.ProductId).trigger('click')
        },
        failure: function (data) {},
    })
}

// Fetch Source Data
function FetchSourceData(keyword, ctrlname, type) {
    //if (typeof ctrlname === 'string') {
    //	ctrlname = '#' + ctrlname;
    //}

    //if ($("#HdnSourceInput").val() == "")
    //	return "DONE";

    //var sourceinput = $.parseJSON($("#HdnSourceInput").val());

    //if ($(sourceinput).length == 0)
    //	return "DONE";

    //var kw = $.grep(sourceinput, function (e) { return e.Keyword.toUpperCase() == keyword.toUpperCase(); });

    //if ($(kw).length == 0)
    //	return "DONE";

    //var selvalue = kw[0].DefaultValue;
    //if (selvalue == null) {
    //	return "DONE";
    //}

    //var iseditable = kw[0].IsEditable;

    //if (type == "OptionText") {
    //	$(ctrlname).find("option[value=" + selvalue + "]").prop('selected', true).change();
    //}
    //else if (type == "DOB") {
    //	var d = new Date(selvalue);
    //	$(ctrlname).datepicker();
    //	$(ctrlname).datepicker('setDate', d);
    //	$(ctrlname).val($(ctrlname).datepicker().val());
    //	$(ctrlname).trigger("change");
    //}
    //else if (type == "DropDown") {
    //	$(ctrlname).val(selvalue);
    //	$(ctrlname).trigger("change");
    //}
    //else {
    //	$(ctrlname).val(selvalue);
    //	if (keyword.toUpperCase() == '@LI_NAME' & selvalue != null) {
    //		$('#txtLifeAssuredFirstName').val(selvalue.split(' ')[0]);
    //		$('#txtLifeAssuredLastName').val(selvalue.split(' ')[1]);
    //	}
    //}

    //if (iseditable == 0) {
    //	$(ctrlname).attr('disabled', 'disabled');
    //}

    return 'DONE'
}

//On change of PT
function PTSelectChange(id) {
    MinMaxSA()
    if (pptSeq < ptSeq) {
        OptionOnPtPPt('PT')
    } else {
        if ($('#<%=ddlPPT.ClientID%>').is(':hidden')) {
            OptionOnPtPPt('PT')
        } else {
            GetPPTList(id)
        }
    }
}

//On change of PPT
function PPTSelectChange() {
    if (FieldsSequence.length > 0) {
        //Filtering Options Selected before PT
        var optList = []
        var optionsBeforePT = []
        optionsBeforePT = $.grep(FieldsSequence, function (j) {
            return j.SequenceNo < ptSeq && j.FieldType.toUpperCase() == 'OPTION'
        })
            .map(function (a) {
                return eval([a.FieldId] - 1)
            })
            .map(function (val) {
                return {
                    key: val,
                    value: $('#ddlOpt' + val + ' option:selected').val(),
                }
            })
        optionsBeforePT = $.grep(optionsBeforePT, function (j) {
            return j.value != undefined
        }).map(function (a) {
            return { key: a.key, value: a.value }
        })
        optList = $.map(optionsBeforePT, function (val) {
            return val.value
        })
        //if (((ProductId == 40045 || ProductId == 40048) && jQuery.inArray(String(1), optList) == -1) || ((ProductId == 40049) && jQuery.inArray(String(3), optList) == -1)) {
        //    var triggerfunctiondata = FieldsSequence.filter(p => p.FieldType.toUpperCase() == "PPT");
        //    var triggerFunction = triggerfunctiondata.length > 0 ? triggerfunctiondata.map(p => p.ChangeTriggerFunction)[0] : '';
        //    if (triggerFunction != null && triggerFunction != '' && triggerFunction != 'NULL') {
        //        eval(triggerFunction);
        //        return;
        //    }
        //}
    }

    if (pptSeq < ptSeq) {
        if ($('#<%=ddlPT.ClientID%>').is(':hidden')) {
            OptionOnPtPPt('PPT')
        } else {
            GetPTList(0)
        }
    } else {
        OptionOnPtPPt('PPT')
    }
}

// Get PPT list of product according PT
function GetPPTList(id) {
    //LoadPartialWithdrawalPer();
    //LoadPartialWithdrawal();

    GetRDInputPT()

    //if ($('#ddlPPT').is(":hidden")) {
    if ($('#ddlPPT').css('display') == 'none') {
        OptionOnPtPPt()
        return
    }

    $('#ddlPPT').find('option').remove().end()

    $('#displaypt').html($('#ddlPT option:selected').text())

    var Prod = $('#hdProductid').val()
    $('.rptval').html($('#ddlPT option:selected').text())

    //Filtering Options Selected before PPT
    var optList = []
    var optionsBeforePPT = []
    optionsBeforePPT = $.grep(FieldsSequence, function (j) {
        return j.SequenceNo < pptSeq && j.FieldType.toUpperCase() == 'OPTION'
    })
        .map(function (a) {
            return eval([a.FieldId] - 1)
        })
        .map(function (val) {
            return {
                key: val,
                value: $('#ddlOpt' + val + ' option:selected').val(),
            }
        })
    optionsBeforePPT = $.grep(optionsBeforePPT, function (j) {
        return j.value != undefined
    }).map(function (a) {
        return { key: a.key, value: a.value }
    })
    optList = $.map(optionsBeforePPT, function (val) {
        return val.value
    })

    var json = $.grep(Masters[0].PtPptMaster, function (e) {
        return e.PTDisplay != '999'
    })

    //PT selected
    var PTselected =
        $('#ddlPT').val() == undefined || $('#ddlPT').val() == '-1'
            ? 0
            : $('#ddlPT').val()

    //Filtering JSON with PT
    json = $.grep(json, function (j) {
        return (
            j.PTFormula === PTselected ||
            j.PTFormula === null ||
            j.PTFormula === '' ||
            PTselected == 0
        )
    })

    //Filtering JSON with option selected
    json = $.grep(json, function (j) {
        return (
            jQuery.inArray(String(j.OptionId), optList) !== -1 ||
            j.OptionId == null ||
            optList == undefined ||
            optList.length == 0
        )
    })

    //Filtering uniquevalues from ptpptmaster

    json = $.grep(json, function (j) {
        return (
            j.PTFormula === id ||
            ((j.PTFormula === null || j.PTFormula === '') && id == 0)
        )
    })
        .map(function (a) {
            return [a.PPTFormula, a.PPTDisplay]
        })
        .filter(function (value, index, self) {
            for (var idx = 0; idx < self.length; idx++) {
                if (value[0] === self[idx][0] && value[1] === self[idx][1]) {
                    if (idx === index) return true
                    else return false
                }
            }
            return false
        })
    json.sort(function (a, b) {
        if (isNaN(a[0]) || isNaN(b[0])) {
            return a[0] > b[0] ? 1 : -1
        }
        return a[0] - b[0]
    })

    //Filtering PTList for WealthUltima
    if ($('#hdProductid').val() == 40009) {
        var option1 = $('#ddlOpt0 :selected').val()
        var option2 = $('#ddlOpt1 :selected').val()
        var Age = calculateAge($('#txtAge').val())
        var PT = $('#ddlPT').val()
        if (option1 == 2 && option2 == 3) {
            json = json.filter(function (el) {
                return Number(el[0]) <= 30 - Age
            })
        } else if (option1 == 2 && option2 == 4) {
            json = json.filter(function (el) {
                return Number(el[0]) <= 30 || el[0] == PT
            })
        } else if (option1 == 1 && option2 == 4) {
            if (PT > 30) {
                json = json.filter(function (el) {
                    return Number(el[0]) <= 30 || el[0] == PT
                })
            } else {
                json = json.filter(function (el) {
                    return Number(el[0]) <= Number(PT)
                })
            }
        } else {
            if (PT > 30) {
                json = json.filter(function (el) {
                    return Number(el[0]) <= 30 - Age
                })
            } else {
                var maxPPT = PT > 30 - Age ? 30 - Age : PT
                json = json.filter(function (el) {
                    return Number(el[0]) <= Number(maxPPT)
                })
            }
        }
    }

    var dlProd = $('#ddlPPT')
    $('#ddlPPT').find('option').remove().end()
    dlProd.append("<option selected='selected' value='-1'>--Select--</option>")

    for (var i = 0; i < json.length; ++i) {
        if (json.length == 1) {
            dlProd.append(
                "<option selected='selected' value='" +
                    json[i][0] +
                    "'>" +
                    json[i][1] +
                    '</option>'
            )
            $(dlProd).trigger('change')
        } else {
            dlProd.append(
                "<option value='" + json[i][0] + "'>" + json[i][1] + '</option>'
            )
        }
    }
    //dlProd.select2().trigger('change');
    //var selvalue = FetchSolutionData("@DISPLAY_PR_PPT");
    //if (selvalue != "ITS NOT FOUND") {
    //	$(dlProd).find("option:contains(" + selvalue + ")").attr('selected', 'selected');
    //	$(dlProd).trigger("change");
    //	dlProd.select2().trigger('change');
    //}

    //FetchSourceData('@PR_PPT', 'dlProd', "OptionText");
    //$(dlProd).trigger('change');
    //$(dlProd).select2().trigger('change');
}
// Get Mode on PPPT
function GetModeOnPPT() {
    var PT = $('#txtPT').is(':hidden')
        ? $('#ddlPT').is(':hidden')
            ? 0
            : $('#ddlPT').val()
        : $('#txtPT').val()
    var PPT = $('#txtPPT').is(':hidden')
        ? $('#ddlPPT').is(':hidden')
            ? 0
            : $('#ddlPPT').val()
        : $('#txtPPT').val()

    var json = Masters[0].Modes
    var dlProd = $('#dynInput_Mode')
    $(dlProd).empty()
    for (var i = 0; i < json.length; ++i) {
        $(dlProd).append(
            '<button type="button" class="annualselect w-m-45 m-t-m-1" onclick="modeChange(this)" value="' +
                json[i].ModeId +
                '">' +
                json[i].ModeName +
                '</button>'
        )
    }

    if (PT == 1 || PPT == 1) {
        var dlProd = $('#dynInput_Mode')
        $('#dynInput_Mode').empty()

        //dlProd.append("<option selected='selected' value='-1'>-- Select --</option>");
        //dlProd.select2().trigger('change');
        for (var i = 0; i < json.length; ++i) {
            if (json.length == 1 || json[i].ModeId == 5)
                dlProd.append(
                    '<button type="button" class="annualselect NotoSans-Regular fl_16 lblClr w-m-45 m-t-m-1" onclick="modeChange(this)" value="' +
                        json[i].ModeId +
                        '" style="flex-basis: 20%;">' +
                        json[i].ModeName +
                        '</button>'
                )
        }
    } else {
        var dlProd = $('#dynInput_Mode')
        $('#dynInput_Mode').empty()

        for (var i = 0; i < json.length; ++i) {
            if (json.length == 1 || json[i].ModeId != 5)
                dlProd.append(
                    '<button type="button" class="annualselect w-m-45 m-t-m-1" onclick="modeChange(this)" value="' +
                        json[i].ModeId +
                        '">' +
                        json[i].ModeName +
                        '</button>'
                )
        }
        //$(dlProd).trigger('change');
        //$(dlProd).select2().trigger('change');
    }

    if (FieldsSequence.length > 0) {
        var DefaultValue = LoadDefaultData('Mode', null, 'dropdown')
        if (DefaultValue != 'ITS NOT FOUND')
            $('#dynInput_Mode').val(DefaultValue).trigger('change')
    }

    $(dlProd).find('button:eq(0)').addClass('activeModeBtn')
}
function modeChange(e) {
    if ($(e).hasClass('activeModeBtn')) {
        //$(e).removeClass('activeDiv');
        //$(e).find('p').addClass('textWhite');
        //$(e).find('a').addClass('textWhite');
        //$(e).find('i').addClass('activeCheckClr');
    } else {
        //$('.annualselect.activeModeBtn').find('p').removeClass('textWhite');
        //$('.annualselect.activeModeBtn').find('a').removeClass('textWhite');
        //$('.annualselect.activeModeBtn').find('i').removeClass('activeCheckClr');
        $('.annualselect.activeModeBtn').removeClass('activeModeBtn')
        $(e).addClass('activeModeBtn')
        //$(e).find('p').addClass('textWhite');
        //$(e).find('a').addClass('textWhite');
        //$(e).find('i').addClass('activeCheckClr');
    }
}
function OptionOnPtPPt(callingflag) {
    GetModeOnPPT()
    var lvl = 1
    $('#displayppt').html($('#ddlPPT option:selected').text())

    var anyOptionBeforePPTLength = 0
    var anyOptionBeforePPT = []

    var seqttochk =
        callingflag == undefined || callingflag == 'PPT' ? pptSeq : ptSeq

    if (FieldsSequence.length > 0) {
        anyOptionBeforePPTLength = FieldsSequence.filter(
            (p) =>
                p.FieldType.toUpperCase() == 'OPTION' &&
                p.SequenceNo < seqttochk
        ).length
    }

    if (anyOptionBeforePPTLength > 0) {
        anyOptionBeforePPT = FieldsSequence.filter(
            (p) =>
                p.FieldType.toUpperCase() == 'OPTION' &&
                p.SequenceNo < seqttochk
        ).map((x) => x.FieldId)
        while (true) {
            if (typeof $('#ddlOpt' + (Number(lvl) - 1)).val() === 'undefined') {
                break
            }
            if (!anyOptionBeforePPT.includes(lvl.toString()))
                LoadSubOptions(lvl, 'PT', changelvl)

            lvl++
        }
    } else {
        while (true) {
            if (typeof $('#ddlOpt' + (Number(lvl) - 1)).val() === 'undefined') {
                break
            }
            LoadSubOptions(lvl, 'PT', 0)
            lvl++
        }
    }
    var pptValStr = $('#ddlPPT option:selected').text()
    pptVal = parseInt(pptValStr)
}
// Load Product PT Value
function LoadPTValue() {
    if ($('#txtPT').is(':hidden')) return

    var Prod = $('#hdProductid').val()
    var PPT = $('#txtPPT').is(':hidden') ? $('#ddlPPT').val() : '0'
    var options = CombineOptions()
    var OptionId = options[0]
    var OptionValues = options[1]

    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/LoadPTValue',
        data:
            "{ProdId:'" +
            Prod +
            "',PPT:'" +
            PPT +
            "',OptionId:'" +
            OptionId +
            "',OptionValue:'" +
            OptionValues +
            "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'text',
        async: 'true',
        success: function (data) {
            if (data.d == '') return

            var json = $.parseJSON(data.d)
            if (json == 'Insufficient inputs') {
                $('#txtPT').val('')
            } else {
                $('#txtPT').val(json)
                $('#displaypt').html(json)
            }
        },
        failure: function (response) {
            alert('Error Loading Data')
        },
    })
}
// Fetch Rider Control using Product ID
function fetch(e, plat) {
    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/GetInitialValues',
        data: "{ProductId:'" + e + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            riderMaster[e] = data
            LoadRiderPTPPT(data, e, plat)
            loadRiderDynControl(data, e, plat) // Load Dynamic Rider Control of Product functionName(riderData, ProductID, Platform)
            loadRiderOption(data, e, plat) // Load Dynamic Rider Option of Product functionName(riderData, ProductID, Platform)
        },
        failure: function (data) {},
    })
}
function GetRDInputPT() {
    var PT =
        $('#txtPT').css('display') == 'none' || $('#txtPT').is(':disabled')
            ? $('#ddlPT').css('display') == 'none'
                ? 0
                : $('#ddlPT').val()
            : $('#txtPT').val()
    if (PT == '' || PT == '0' || PT == '-1' || $('#txtAge').val() == '') {
        return
    }

    var RiderDetail = Masters['0'].RiderDetails
    var RiderID = new Array()

    for (var i = 0; RiderDetail != null && i < RiderDetail.length; ++i) {
        if (
            RiderDetail[i].PTInput == '2' &&
            RiderDetail[i].PPTInput == '1' &&
            $('#RDPPT_' + RiderDetail[i].ProductId + '').css('display') ==
                'block'
        ) {
            RiderID.push(RiderDetail[i].ProductId)
        }
    }

    if (RiderID.length == 0) {
        return
    }

    var Pramas = new Array()
    Pramas.push({ key: '@PR_ID', value: $('#hdProductid').val() })
    Pramas.push({ key: '@PR_PT', value: PT })
    Pramas.push({
        key: '@LI_ENTRY_AGE',
        value: calculateAge($('#txtAge').val()),
    })

    $.ajax({
        type: 'POST',
        url: 'Input1.aspx/RDInputPT',
        data:
            "{RiderIds:'" +
            JSON.stringify(RiderID) +
            "',Param:'" +
            JSON.stringify(Pramas) +
            "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'text',
        async: 'false',
        success: function (data) {
            var result = data.d

            for (var i = 0; result != null && i < result.length; i++) {
                GetRDPPTList(result[i].Key, result[i].Value)
            }
        },
        failure: function (response) {
            alert('Error Loading Data')
        },
    })
}
function GetRDPPTList(RDId, id) {
    if ($('#RDPPT_' + RDId + '').css('display') == 'none') {
        return
    }

    $('#RDPPT_' + RDId + '')
        .find('option')
        .remove()
        .end()
    var json = riderMaster[RDId].d.PtPptMasters
    json = $.grep(json, function (j) {
        return (
            j.PTFormula === id ||
            ((j.PTFormula === null || j.PTFormula === '') && id == 0)
        )
    })
        .map(function (a) {
            return [a.PPTFormula, a.PPTDisplay]
        })
        .filter(function (value, index, self) {
            for (var idx = 0; idx < self.length; idx++) {
                if (value[0] === self[idx][0] && value[1] === self[idx][1]) {
                    if (idx === index) return true
                    else return false
                }
            }
            return false
        })
    json.sort(function (a, b) {
        if (isNaN(a[0]) || isNaN(b[0])) {
            return a[0] > b[0] ? 1 : -1
        }
        return a[0] - b[0]
    })

    var dlProd = $('#RDPPT_' + RDId + '')
    $('#RDPPT_' + RDId + '')
        .find('option')
        .remove()
        .end()
    dlProd.append(
        '<option value="-1" selected="selected"> Select Premium Paying Term</option>'
    )

    for (var i = 0; i < json.length; ++i) {
        if (json.length == 1) {
            dlProd.append(
                "<option selected='selected' value='" +
                    json[i][0] +
                    "'>" +
                    json[i][1] +
                    '</option>'
            )
            $(dlProd).trigger('change')
        } else {
            dlProd.append(
                "<option value='" + json[i][0] + "'>" + json[i][1] + '</option>'
            )
        }
    }
}
function LoadRiderPTPPT(data, RDId, plat) {
    var RiderDetail = $.grep(Masters['0'].RiderDetails, function (n) {
        return n.ProductId === RDId
    })['0']
    if (RiderDetail.PTInput == 1) {
        $('#divRDPT_' + RDId + '').show()
        var json = data.d.PtPptMasters.map(function (a) {
            return [a.PTFormula, a.PTDisplay]
        }).filter(function (value, index, self) {
            for (var idx = 0; idx < self.length; idx++) {
                if (value[0] === self[idx][0] && value[1] === self[idx][1]) {
                    if (idx === index) return true
                    else return false
                }
            }
            return false
        })
        json.sort(function (a, b) {
            if (isNaN(a[0]) || isNaN(b[0])) {
                return a[0] > b[0] ? 1 : -1
            }
            return a[0] - b[0]
        })

        var dlProd = $('#RDPT_' + RDId + '')
        $('#RDPT_' + RDId + '')
            .find('option')
            .remove()
            .end()
        dlProd.append(
            '<option value="-1" selected="selected">-- Select --</option>'
        )

        for (var i = 0; i < json.length; ++i) {
            if (json.length == 1) {
                dlProd.append(
                    "<option selected='selected' value='" +
                        json[i][0] +
                        "'>" +
                        json[i][1] +
                        '</option>'
                )
                $(dlProd).trigger('change')
            } else {
                dlProd.append(
                    "<option value='" +
                        json[i][0] +
                        "'>" +
                        json[i][1] +
                        '</option>'
                )
            }
        }
    }
    if (RiderDetail.PPTInput == 1) {
        $('#divRDPPT_' + RDId + '').show()
    }
}
// Load Dynamic Rider Control of Product functionName(riderData, ProductID, Platform)
function loadRiderDynControl(data, riderId, platform) {
    var data = data.d.DynamicKeywordList
    var json = data.Keywords
    var listval = data.ListVals
    var htmlgenerate = ''
    for (var i = 0; i < json.length; ++i) {
        var KeywordName = json[i].KeywordName.replace('@', '')
        var FieldCaption = json[i].FieldCaption
        var IsMapped = json[i].IsMapped
        var FieldType = json[i].FieldType
        var OnlyForUnder = json[i].OnlyForUnderwriter

        if (IsMapped == false || IsMapped == null) {
            // If Ismapped == False then control will render according Riders
            if (FieldType.toUpperCase() == 'CHECKBOX') {
                //'<div class="col-md-3 col-sm-6 col-xs-6 p-r-0' + (platform == 13)? "platDiv hide" : ""+'">';
                htmlgenerate +=
                    '<div class="col-md-12 col-sm-12 col-xs-12 p-r-0 ' +
                    (platform == 13 ? 'platDiv hide' : '') +
                    '">'
                htmlgenerate +=
                    '<label class="autoalign title-field">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                htmlgenerate +=
                    '<div class="col-lg-6 col-sm-6 col-xs-6 text-center"><input type="checkbox" class="dynamic_checkbox" id="' +
                    KeywordName +
                    '_' +
                    riderId +
                    '" /></div>'
                htmlgenerate += '</div>'
                htmlgenerate += '</div>'
            } else if (FieldType.toUpperCase() == 'LIST') {
                htmlgenerate +=
                    '<div class="col-md-12 col-sm-12 col-xs-12 p-r-0 ' +
                    (platform == 13 ? 'platDiv hide' : '') +
                    '">'
                htmlgenerate +=
                    '<label class="autoalign title-field">' +
                    FieldCaption +
                    '</label>'
                htmlgenerate += '</div>'
                htmlgenerate +=
                    '<select class="form-control" data-default="' +
                    (json[i].DefaultValue != null ? json[i].DefaultValue : '') +
                    '" id="' +
                    KeywordName +
                    '_' +
                    riderId +
                    '"><option value="-1">--Select--</option>'

                //var selvalue = FetchSolutionData("@" + KeywordName);

                for (var ii = 0; ii < listval.Values.length; ii++) {
                    if (
                        listval.Values[ii].Keyword.toUpperCase() ==
                        json[i].KeywordName.toUpperCase()
                    ) {
                        var args = listval.Values[ii].valuePair
                        for (var key in args) {
                            if (args.hasOwnProperty(key)) {
                                //htmlgenerate += selvalue == key ? '<option selected="selected" value="' + key + '">' + args[key] + '</option>' : '<option value="' + key + '">' + args[key] + '</option>';
                            }
                        }
                        break
                    }
                }

                htmlgenerate += '</select></div></div>'
            } else if (FieldType.toUpperCase() == 'DOB') {
                htmlgenerate +=
                    '<div class="col-md-12 col-sm-12 col-xs-12 p-r-0 ' +
                    (platform == 13 ? 'platDiv hide' : '') +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate +=
                    '<div class="col-lg-10 col-md-10 col-sm-9 col-xs-9 child_DOB noPadding">'
                htmlgenerate += '<div class="input-group date">'
                htmlgenerate += '<span class="fa fa-times clear-date"></span>'
                var selvalue = FetchSolutionData('@' + KeywordName)
                if (selvalue != 'ITS NOT FOUND') {
                    //var d = new Date();
                    var d = new Date($('#hdnFreezeDate').val())

                    var year = d.getFullYear() - Number(selvalue)
                    htmlgenerate +=
                        '<input type="text" class="dynDOB DOB form-control" value="01 Jan ' +
                        year +
                        '" id="dyn' +
                        KeywordName +
                        '" onchange="ChangeDate(this.id);" />'
                } else {
                    htmlgenerate +=
                        '<input type="text" class="dynDOB DOB form-control" id="' +
                        KeywordName +
                        '_' +
                        riderId +
                        '" onchange="ChangeDate(this.id);" />'
                }
                htmlgenerate +=
                    '<span class="input-group-addon"><span class="fa fa-calendar" onclick= "$(\'#dyn' +
                    KeywordName +
                    '\').focus();" ></span></span></div>'
                htmlgenerate += '</div>'

                htmlgenerate +=
                    '<div class="col-md-2 col-sm-3 col-xs-3 hide-mobile">'
                htmlgenerate += '<div class="form-control-dynamic">'
                htmlgenerate +=
                    '<div class="label_input labelHeight" style="height: 20px;">'
                htmlgenerate += '<div class="hidden-side-label"></div>'
                htmlgenerate += '<label>Age</label>'
                htmlgenerate += '</div>'
                htmlgenerate += '<div class="input-group age">'
                htmlgenerate +=
                    '<span class="input-group-addon" id="lbldyn' +
                    KeywordName +
                    '"></span>'
                htmlgenerate += '</div>'
                htmlgenerate += '</div></div></div></div>'
            } else if (FieldType.toUpperCase() == 'DATE') {
                htmlgenerate +=
                    '<div class="col-md-12 col-sm-12 col-xs-12 p-r-0 ' +
                    (platform == 13 ? 'platDiv hide' : '') +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                //htmlgenerate += '<div class="label_input labelHeight" style="height: 20px;">';
                //htmlgenerate += '<div class="hidden-side-label"></div>';
                //htmlgenerate += '<label class="autoalign title-field">' + FieldCaption + '</label>';
                //htmlgenerate += '</div>';
                var selvalue = FetchSolutionData('@' + KeywordName)
                if (selvalue != 'ITS NOT FOUND') {
                    htmlgenerate +=
                        '<input type="text" value="' +
                        selvalue +
                        '" class="dynDOB DOB form-control" id="dyn' +
                        KeywordName +
                        '" onchange="ChangeDate(this.id);" />'
                } else {
                    htmlgenerate +=
                        '<input type="text" class="dynDOB DOB form-control" id="' +
                        KeywordName +
                        '_' +
                        riderId +
                        '" onchange="ChangeDate(this.id);" />'
                }
                htmlgenerate +=
                    '<span class="input-group-addon"><span class="fa fa-calendar" onclick= "$(\'#dyn' +
                    KeywordName +
                    '\').focus();" ></span></span></div>'
                htmlgenerate += '</div>'
            } else {
                htmlgenerate +=
                    '<div class="col-md-12 col-sm-12 col-xs-12 p-r-0 ' +
                    (platform == 13 ? 'platDiv hide' : '') +
                    '">'
                htmlgenerate += '<div class="form-control-dynamic">'
                //htmlgenerate += '<div class="label_input labelHeight" style="height: 20px;">';
                //htmlgenerate += '<div class="hidden-side-label"></div>';
                //htmlgenerate += '<label class="autoalign title-field">' + FieldCaption + '</label>';
                //htmlgenerate += '</div>';
                var selvalue = FetchSolutionData('@' + KeywordName)
                //if (KeywordName == 'RD_EMR_RATE') {
                //    if (selvalue != "ITS NOT FOUND") {
                //        htmlgenerate += '<input type="text" placeholder="' + FieldCaption + '" value="' + selvalue + '" class="form-control" onkeypress="return isNumberValidate(event)" id="' + KeywordName + '_' + riderId + '" />';
                //    }
                //    else {
                //        htmlgenerate += '<input type="text" placeholder="' + FieldCaption + '" value="" class="form-control" onkeypress="return isNumberValidate(event)" id="' + KeywordName + '_' + riderId + '" />';
                //    }
                //} else

                {
                    if (selvalue != 'ITS NOT FOUND') {
                        if (selvalue == undefined) {
                            selvalue = ''
                        }
                        htmlgenerate +=
                            '<input type="text" placeholder="' +
                            FieldCaption +
                            '" value="' +
                            selvalue +
                            '" class="form-control fl_14 NotoSans-Regular" id="' +
                            KeywordName +
                            '_' +
                            riderId +
                            '" />'
                    } else {
                        htmlgenerate +=
                            '<input type="text" placeholder="' +
                            FieldCaption +
                            '" value="' +
                            (json[i].DefaultValue != null
                                ? json[i].DefaultValue
                                : '') +
                            '"  class="form-control fl_14 NotoSans-Regular" id="' +
                            KeywordName +
                            '_' +
                            riderId +
                            '" />'
                    }
                }

                htmlgenerate +=
                    '</div><div class="pt-2" id="err_' +
                    KeywordName +
                    '_' +
                    riderId +
                    '"></div></div>'
            }

            arrParam.push(KeywordName)

            if (OnlyForUnder) {
                $('#underwritingcontrol_' + riderId).append(htmlgenerate)
                $('#underwritingcontrol_' + riderId).css('display', 'none')
            } else {
                if (
                    FieldCaption != 'Health Extra (%)' &&
                    FieldCaption != 'Heath Extra (%)'
                )
                    $('#dynamiccontrol_' + riderId).append(htmlgenerate)
                else {
                    $('#dynamiccontrol_' + riderId)
                        .append(htmlgenerate)
                        .hide()
                }
            }
            htmlgenerate = ''
        } else {
            $('.' + KeywordName).html(FieldCaption)
        }
    }

    for (var ii = 0; ii < listval.Values.length; ii++) {
        var ddl =
            'ddl' + listval.Values[ii].Keyword.toUpperCase().replace('@', '')

        if (!(typeof $('#' + ddl).val() === 'undefined')) {
            $('#' + ddl)
                .find('option')
                .remove()
                .end()
            htmlgenerate = ''
            var args = listval.Values[ii].valuePair
            for (var key in args) {
                if (args.hasOwnProperty(key)) {
                    htmlgenerate +=
                        '<option value="' + key + '">' + args[key] + '</option>'
                }
            }
            $('#' + ddl).append(htmlgenerate)

            var selvalue = FetchSolutionData(
                '@' + listval.Values[ii].Keyword.toUpperCase().replace('@', '')
            )
            if (selvalue != 'ITS NOT FOUND') {
                $('#' + ddl).val(selvalue)
            }
        }
    }
}
// Load Rider Option
function loadRiderOption(data, riderId, platform) {
    var json = data.d.OptionLevel
    for (var i = 0; json != null && i < json.length; ++i) {
        var k = json[i].OptionLevelId
        var v = json[i].OptionLevelName

        var sel =
            '<select id="ddlOptRd' +
            i +
            '" data-opt="RD_OPTION_' +
            k +
            '_' +
            riderId +
            '" onchange="OptSelChngRider(this)" class="form-control"></select>'
        $(sel).append("<option value='-1'>-- Select --</option>")

        var htmlgenerate = ''
        htmlgenerate +=
            '<div class="col-md-6 col-sm-6 col-xs-6 p-r-0 ' +
            (platform == 13 ? 'platDiv hide' : '') +
            '" id="divoptionRd' +
            i +
            '">'
        htmlgenerate += "<div class='form-control-dynamic'>"
        htmlgenerate +=
            '<div class="label_input labelHeight" style="height: 20px;">'
        htmlgenerate += '<div class="hidden-side-label"></div>'
        htmlgenerate += '<label class="autoalign title-field">' + v + '</label>'
        htmlgenerate += '</div>'
        htmlgenerate += sel
        htmlgenerate += '</div>'
        htmlgenerate += '</div>'

        htmlgenerate +=
            "<div class='col-md-3 col-sm-6 col-xs-6 p-r-0 hide' id='divtxtOptRider" +
            i +
            "'>"
        htmlgenerate += "<div class='form-control-dynamic'>"
        htmlgenerate += '</div>'
        htmlgenerate += "<div class='pt-2' id='err_OptRider" + i + "'></div>"
        htmlgenerate += '</div>'

        $('#optionDiv_' + riderId).append(htmlgenerate)
        LoadSubOptionsRd(data, Number(i) + 1, 'Default', 0)
    }
}
// Load Sub Option Of Rider
function LoadSubOptionsRd(optdata, lvl, Sender, ChangeLevel) {
    var Parent = ''

    var levl = lvl
    while (levl > 1) {
        Parent = Parent.concat($('#ddlOptRd' + Number(levl - 2)).val()).concat(
            ','
        )
        levl = Number(levl) - 1
    }

    var data =
        Sender.toLowerCase() == 'default'
            ? FilterOptionsRd(optdata, lvl, '', Sender, 0)
            : FilterOptionsRd(optdata, lvl, Parent, Sender, ChangeLevel)

    var dlProd = $('#ddlOptRd' + (Number(lvl) - 1))
    var txtOpt = $('#txtOptionRd' + (Number(lvl) - 1))
    if (data == null) {
        $('.loader').hide()
        //LoadPTValue();
        // dlProd.attr('disabled', 'disabled');

        if (typeof $('#ddlOptRd' + Number(lvl)).val() === 'undefined') {
            return
        } else {
            LoadSubOptionsRd(optdata, Number(lvl) + 1, Sender, ChangeLevel)
            return
        }
    }
    var json = data
    if (json == '' || json.length == 0) {
        $(dlProd).find('option').remove().end()
        dlProd.attr('disabled', 'disabled')
        $(txtOpt).val('')
        $('#lbltxtRiderOpt' + (Number(lvl) - 1)).html('')
        txtOpt.attr('disabled', 'disabled')

        if (typeof $('#ddlOptRd' + Number(lvl)).val() === 'undefined') {
            return
        } else {
            LoadSubOptions(Number(lvl) + 1, Sender, ChangeLevel)
            return
        }
    }

    var id
    var dlProd = $('#ddlOptRd' + (Number(lvl) - 1))
    $(dlProd).find('option').remove().end()
    dlProd.removeAttr('disabled')
    txtOpt.removeAttr('disabled')

    if (json.length == 1) {
        dlProd.append("<option value='-1'>-- Select --</option>")
    } else {
        dlProd.append(
            "<option selected='selected' value='-1'>-- Select --</option>"
        )
    }
    //  alert(json.length);

    for (var i = 0; i < json.length; ++i) {
        if (json.length == 1) {
            dlProd.append(
                "<option selected='selected' value='" +
                    json[0][0] +
                    "'>" +
                    json[0][1] +
                    '</option>'
            )
            dlProd.trigger('change')

            if (json[i][1] == null || json[i][1] == '')
                $('#divoptionRd' + (Number(lvl) - 1)).css('display', 'none')

            OptSelChngRider($('#ddlOptRd' + (Number(lvl) - 1)))
        } else {
            dlProd.append(
                "<option value='" + json[i][0] + "'>" + json[i][1] + '</option>'
            )
        }
    }
}
// On Option select change render rider value according change option value
function OptSelChngRider(id) {
    var selectCh = $(id).val()
    if (selectCh == '-1') {
        $('#divtxtOptRider1').addClass('NoneDis').removeClass('DisBlock ')
    } else {
        $('#divtxtOptRider1').addClass('DisBlock').removeClass('NoneDis hide')
    }
    if (id.selectedIndex == 0 || id.value == undefined) {
        $('#divtxtOptRider1').addClass('hide').removeClass('DisBlock')
        return
    }
    var OptionId = id.value
    var lvl = id.id.substring(8, id.id.length)
    var opList = $.grep(riderMaster.d.OptionMaster, function (n) {
        return n.OptionId == OptionId
    })

    LoadSubOptionsRd(riderMaster, Number(lvl) + 2, 'Option', Number(lvl) + 1)
    var dvt = $('#divtxtOptRider' + lvl)
    $(dvt).html('')
    if (opList[0] == null || opList[0].InputFieldType == null) {
        return
    }
    var formControlDyn = ''
    dvt.addClass('platDiv hide')
    formControlDyn =
        "<div class='label_input labelHeight' style='height: 20px;'><div class='hidden-side-label'></div><label class='autoalign'>" +
        opList[0].InputFieldName +
        '</label></div>'
    if (opList[0].InputFieldType.toUpperCase() == 'DOB') {
        formControlDyn +=
            "<div id='borrowerRiderDOB' class='input-group data'></div>"
        $(dvt).html(
            '<div class="form-control-dynamic">' + formControlDyn + '</div>'
        )
        $('#borrowerRiderDOB').append(
            "<input type='text' id='txtRiderOpt" +
                lvl +
                "' class='dynDOB form-control DOB errOPTION_VALUE_RD" +
                (Number(lvl) + 1) +
                "' onchange='ChangeDate(this.id);'/>"
        )
        $('#borrowerRiderDOB').append(
            '<span class="input-group-addon"><span class="fa fa-calendar" onclick= "$(\'#txtRiderOpt' +
                lvl +
                '\').focus();" ></span></span>'
        )
        $('#borrowerRiderDOB').append(
            '<span class="input-group-addon" id="lbltxtRiderOpt' +
                lvl +
                '"></span>'
        )
    } else if (opList[0].InputFieldType.toUpperCase() == 'STRING') {
        formControlDyn +=
            "<input type='text' id='txtRiderOpt" +
            lvl +
            "' class='form-control errOPTION_VALUE_RD" +
            (Number(lvl) + 1) +
            "'/>"
        $(dvt).html(
            '<div class="form-control-dynamic">' + formControlDyn + '</div>'
        )
    } else if (opList[0].InputFieldType.toUpperCase() == 'CHECKBOX') {
        formControlDyn +=
            "<input type='checkbox' id='chkOptionRd" +
            lvl +
            "' class='checkBoxOption errOPTION_VALUE_RD" +
            (Number(lvl) + 1) +
            "'/>"
        $(dvt).html(
            '<div class="form-control-dynamic">' + formControlDyn + '</div>'
        )
        $('#chkOptionRd' + lvl)
            .parent()
            .parent()
            .find('.label_input')
            .attr('style', 'text-align:center !important;margin:0 !important;')
    } else {
        formControlDyn +=
            "<input type='number' step='any' id='txtOptionRd" +
            lvl +
            "'data-opt='RD_OPTION_VALUE_" +
            lvl +
            "' class='form-control errOPTION_VALUE_RD " +
            (Number(lvl) + 1) +
            "'/>"
        $(dvt).html(
            '<div class="form-control-dynamic">' + formControlDyn + '</div>'
        )
    }
}
function OnChangeMode() {
    // EnableDisable();
}
function loadOptionOnChannel() {
    if ($('#hdProductid').val() == '12030') {
        if ($('#dynPR_CHANNEL').val() != '15') {
            $('#ddlOpt0 > option').each(function () {
                if (this.value == '10' || this.value == '22') {
                    this.disabled = true
                } else {
                    this.disabled = false
                }
            })
        } else {
            $('#ddlOpt0 > option').each(function () {
                if (this.value == '10' || this.value == '22') {
                    this.disabled = false
                } else {
                    this.disabled = true
                }
            })
        }
        //$('#ddlOpt0').select2();
        //$('#ddlOpt0').select2();
    }
    //else if ($('#hdProductid').val() == "12063") {
    //    if ($("#dynPR_CHANNEL").val() == "15") {
    //        $("#ddlOpt0 > option").each(function () {
    //            if (this.value == '3' || this.value == '4' || this.value == '5' || this.value == '6' || this.value == '7' || this.value == '8' || this.value == '9' || this.value == '12' || this.value == '13') {
    //                this.disabled = true;
    //            }
    //            else {
    //                this.disabled = false;
    //            }
    //        });
    //    } else {
    //        $("#ddlOpt0 > option").each(function () {
    //            if (this.value < 20) {
    //                this.disabled = false;
    //            }
    //            else {
    //                this.disabled = true;
    //            }
    //        });

    //    }

    //    //$('#ddlOpt0').select2();
    //}
    else if ($('#hdProductid').val() == '12063') {
        if ($('#dynPR_CHANNEL').val() == '15') {
            $('.NATURE_OF_WITHDRAWL').removeClass('hide')
            $('.EMPLOYEE_CAT').removeClass('hide')
            $('#dynNATURE_OF_WITHDRAWL').val('-1').trigger('change')
            $('#dynEMPLOYEE_CAT').val('-1').trigger('change')

            if ($('#dynNATURE_OF_WITHDRAWL').val() == '1') {
                $('#ddlOpt0 > option').each(function () {
                    if (
                        this.value == '3' ||
                        this.value == '4' ||
                        this.value == '5' ||
                        this.value == '6' ||
                        this.value == '7' ||
                        this.value == '8' ||
                        this.value == '9' ||
                        this.value == '12' ||
                        this.value == '13'
                    ) {
                        this.disabled = true
                        $(this).hide()
                    } else {
                        this.disabled = false
                        $(this).show()
                    }
                })
            }
        } else {
            $('#dynNATURE_OF_WITHDRAWL').val('-1').trigger('change')
            $('#dynEMPLOYEE_CAT').val('-1').trigger('change')
            $('.NATURE_OF_WITHDRAWL').addClass('hide')
            $('.EMPLOYEE_CAT').addClass('hide')

            $('#ddlOpt0 > option').each(function () {
                if (this.value < 20) {
                    this.disabled = false
                    $(this).show()
                } else {
                    this.disabled = true
                    $(this).hide()
                }
            })
        }

        $('#ddlOpt0').val('-1').trigger('change')
        //$('#ddlOpt0').select2();
        $('#ddlOpt1').val('-1').trigger('change')
    }
}

function loadSubChannel() {
    if ($('#hdProductid').val() == '12063') {
        if (
            $('#dynNATURE_OF_WITHDRAWL').val() == '1' &&
            ($('#dynEMPLOYEE_CAT').val() == '1' ||
                $('#dynEMPLOYEE_CAT').val() == '2')
        ) {
            $('#ddlOpt0 > option').each(function () {
                if (this.value == '21') {
                    this.disabled = false
                    $(this).show()
                } else {
                    this.disabled = true
                    $(this).hide()
                }
            })
        } else {
            $('#ddlOpt0 > option').each(function () {
                if (
                    this.value == '3' ||
                    this.value == '4' ||
                    this.value == '5' ||
                    this.value == '6' ||
                    this.value == '7' ||
                    this.value == '8' ||
                    this.value == '9' ||
                    this.value == '12' ||
                    this.value == '13'
                ) {
                    this.disabled = true
                    $(this).hide()
                } else {
                    this.disabled = false
                    $(this).show()
                }
            })
        }
        $('#ddlOpt0').val('-1').trigger('change')
        // $('#ddlOpt0').select2();
    }
}
function LoadDefaultValue() {
    if (ParentProductID == 12057) {
        if ($('#ddlOpt0').val() == 2) {
            $('.Occupation_Extra_morbidity').addClass('hide')
            $('.Resident_Extra_Morbidity').addClass('hide')
            $('.Sport_Extra_Morbidity').addClass('hide')
            $('.Other_Extra_Morbidity').addClass('hide')
            $('.AGE_EXTRA_MORBIDITY').addClass('hide')
            $('.Extra_Morbidity').addClass('hide')
            $('.Resident_Extra_Spouse').removeClass('hide')
            $('.Occupation_Extra_Spouse').removeClass('hide')
            $('.Sport_Extra_Spouse').removeClass('hide')
            $('.Other_Extra_Spouse').removeClass('hide')
            $('.EMR_RATE_SPOUSE').removeClass('hide')
            $('.AGE_EXTRA_SPOUSE').removeClass('hide')
            if ($('input[name="yesNotoggle"]:checked').val() == 'No') {
                let ProGender =
                    $('input[name="chkGenderProposer"]:checked')
                        .next()
                        .find('span:eq(1)')
                        .text() == 'Male'
                        ? 9
                        : $('input[name="chkGenderProposer"]:checked')
                                .next()
                                .find('span:eq(1)')
                                .text() == 'Female'
                          ? 10
                          : $('input[name="chkGenderProposer"]:checked')
                                  .next()
                                  .find('span:eq(1)')
                                  .text() == 'Third Gender'
                            ? 11
                            : ''
                let PROPOSER_NAME = $('#txtProposerfullName').val()
                let PROPOSER_DOB = moment(
                    $('#txtProposerDOB').val(),
                    'DD-MM-YYYY'
                ).format('DD MMM YYYY')

                if (
                    $('#ddlOpt2').is(':visible') &&
                    ($('#ddlOpt2').val() == '-1' || $('#ddlOpt2').val() == '')
                ) {
                    $('#ddlOpt2 option:selected').removeAttr('selected')
                    $('#ddlOpt2')
                        .find("option[value='" + ProGender + "']")
                        .attr('selected', 'selected')
                    $('#ddlOpt2').attr('disabled', 'disabled').trigger('change')
                }

                if (
                    $('#txtOption1').is(':visible') &&
                    $('#txtOption1').val() == ''
                ) {
                    $('#divoption3').hide()
                    $('#txtOption1').val(PROPOSER_NAME)
                    $('#txtOption1').prop('disabled', 'disabled')
                }

                if (
                    $('#txtOption3').is(':visible') &&
                    $('#txtOption3').val() == ''
                ) {
                    //$("#txtOption9").datepicker();
                    //$("#txtOption9").datepicker('setDate', new Date(PROPOSER_DOB));
                    $('#txtOption3').val(PROPOSER_DOB)
                    $('#txtOption3')
                        .attr('disabled', 'disabled')
                        .trigger('change')
                }
            } else {
                $('#ddlOpt2').prop('disabled', false)
                $('#ddlOpt2').val(-1).trigger('change')
                $('#txtOption1').prop('disabled', false)
                $('#txtOption1').val('')
                $('#txtOption3').prop('disabled', false)
                $('#txtOption3').val('').trigger('change')
            }
        } else if ($('#ddlOpt0').val() == 3) {
            $('.Occupation_Extra_morbidity').removeClass('hide')
            $('.Resident_Extra_Morbidity').removeClass('hide')
            $('.Sport_Extra_Morbidity').removeClass('hide')
            $('.Other_Extra_Morbidity').removeClass('hide')
            $('.AGE_EXTRA_MORBIDITY').removeClass('hide')
            $('.Extra_Morbidity').removeClass('hide')
            $('.Resident_Extra_Spouse').addClass('hide')
            $('.Occupation_Extra_Spouse').addClass('hide')
            $('.Sport_Extra_Spouse').addClass('hide')
            $('.Other_Extra_Spouse').addClass('hide')
            $('.EMR_RATE_SPOUSE').addClass('hide')
            $('.AGE_EXTRA_SPOUSE').addClass('hide')
        } else if ($('#ddlOpt0').val() == 6) {
            $('.Occupation_Extra_morbidity').addClass('hide')
            $('.Resident_Extra_Morbidity').addClass('hide')
            $('.Sport_Extra_Morbidity').addClass('hide')
            $('.Other_Extra_Morbidity').addClass('hide')
            $('.AGE_EXTRA_MORBIDITY').addClass('hide')
            $('.Extra_Morbidity').addClass('hide')
            $('.Resident_Extra_Spouse').removeClass('hide')
            $('.Occupation_Extra_Spouse').removeClass('hide')
            $('.Sport_Extra_Spouse').removeClass('hide')
            $('.Other_Extra_Spouse').removeClass('hide')
            $('.EMR_RATE_SPOUSE').removeClass('hide')
            $('.AGE_EXTRA_SPOUSE').removeClass('hide')
        } else {
            $('.Occupation_Extra_morbidity').addClass('hide')
            $('.Resident_Extra_Morbidity').addClass('hide')
            $('.Sport_Extra_Morbidity').addClass('hide')
            $('.Other_Extra_Morbidity').addClass('hide')
            $('.AGE_EXTRA_MORBIDITY').addClass('hide')
            $('.Extra_Morbidity').addClass('hide')
            $('.Resident_Extra_Spouse').addClass('hide')
            $('.Occupation_Extra_Spouse').addClass('hide')
            $('.Sport_Extra_Spouse').addClass('hide')
            $('.Other_Extra_Spouse').addClass('hide')
            $('.EMR_RATE_SPOUSE').addClass('hide')
            $('.AGE_EXTRA_SPOUSE').addClass('hide')
        }
    }
}

var isvalid = false
var otpcount = 0
function GenerateOTP() {
    var mobileNo = $('#mobId').val()

    $('.main-content .required:visible').each(function () {
        if (this.value == ' ' || this.value == '') {
            $(this).addClass('errorTxtbox')
            isvalid = false
        } else {
            $(this).removeClass('errorTxtbox')
            isvalid = true
        }
    })
    //if ($('#NameId').val() == '') {
    //    alert('Please Enter Name');
    //    return false;
    //}
    //if (mobileNo == '') {
    //    alert('Please Enter Mobile Number');
    //    return false;
    //}
    if (isvalid == true) {
        showLoader()
        var solnnamesel = localStorage['SolutionSelected']
        var temp = solnnamesel
        if (temp == undefined) {
        } else {
            dataLayer.push({
                event: 'PNB-benefitIllustrator-get OTP',

                SolutionSelected: localStorage['SolutionSelected'],

                planType: localStorage['PlanType'],

                planName: localStorage['PlanName'],

                assuredGender: localStorage['LAGender'],

                assuredAge: localStorage['LAAge'],

                proposerGender: localStorage['PropoGender'],

                proposerAge: localStorage['PropoAge'],

                PNBMetLifeAccidentalDeathBenefitRiderPlus:
                    localStorage['accDeathBR'],

                PNBMetLifeSeriousIllnessRider: localStorage['SerIllR'],

                PNBMetLifeCriticalIllnessRider: localStorage['criIllR'],

                PNBMetLifeAccidentalDisabilityBenefitRider:
                    localStorage['accDisabBenR'],

                state: $('#ddlCity').val().split(',')[1],

                city: $('#ddlCity').val().split(',')[0],

                category: 'PNB Benefit Illustrator',

                action: 'GET OTP',

                label: 'Get a call back form',
            })
        }
        $.ajax({
            type: 'POST',
            url: 'homepage.aspx/GenerateOTP',
            data: "{mobileNo:'" + mobileNo + "'}",
            contentType: 'application/json; charset=utf-8',
            datatype: 'json',
            async: 'true',
            success: function (data) {
                if (
                    data.d != null &&
                    data.d.Status.toLowerCase() == 'success'
                ) {
                    //if ($.trim(data.d.Response) != "") {
                    // var responseData = JSON.parse(data.d.Response);
                    //transId = responseData.transactionId;
                    //if ($.trim(transId) != "") {
                    /*alert('Please Enter OTP');*/
                    $('#submitId')
                        .removeAttr('disabled')
                        .css('cursor', 'pointer')
                    //}
                    //else {
                    //        alert($.trim(responseData.errorDetails));
                    //    }
                    //} else {
                    //    /*alert("Invalid data.");*/
                    //    alert("Too Many Attempts.Please try after some time");

                    //}
                } else {
                    alert('Too Many Attempts.Please try after some time')

                    //alert(data.d.Message);
                }

                //var downloadTimer = setInterval(function () {
                //    if (fewSeconds <= 0) {
                //        clearInterval(downloadTimer);
                //    }
                //    document.getElementById("progressBar").value = 10 - fewSeconds;
                //    fewSeconds -= 1;
                //    btn.removeClass('hideClick');
                //}, 1000);
                //    setTimeout(function () {
                //        btn.removeClass('hideClick');
                //    }, fewSeconds * 1000);

                otpcount += 1
                if (otpcount <= 3) {
                    var btn = $('.OTPSelect')
                    // btn.addClass('hideClick')
                    $('#progressBar').text('')
                    var timeleft = 10
                    var downloadTimer = setInterval(function () {
                        if (timeleft <= 0) {
                            clearInterval(downloadTimer)
                        }
                        $('.OTPSelect').addClass('hide')
                        $('.lds-spinner').removeClass('hide')
                        //$('#progressBar').text("Resend in: " + timeleft)
                        timeleft--
                    }, 1100)
                    setTimeout(function () {
                        if (otpcount == 3) {
                            btn.addClass('hideClick')
                        }
                        // btn.removeClass('hideClick');
                        $('#progressBar').text('OTP send successfully')
                        $('.OTPSelect').removeClass('hide')
                        $('.lds-spinner').addClass('hide')
                    }, timeleft * 1300)
                }

                hideLoader()
            },
            failure: function (data) {
                alert('Something went wrong. Please contact administrator.')
            },
        })
    }
}

function ValidateOTP() {
    var otp = $('#OTPVal').val()
    if (otp == '') {
        alert('Please Enter OTP')
        return false
    }
    if (!$('#submitcheck').is(':checked')) {
        alert('Please Agree Above Details')
        return false
    }
    $.ajax({
        type: 'POST',
        url: 'homepage.aspx/ValidateOTP',
        data: "{otp:'" + otp + "'}", // , transId:'" + transId + "'
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            if (data.d != null && data.d.Status.toLowerCase() == 'success') {
                //if ($.trim(data.d.Response) != "") {
                //    var responseData = JSON.parse(data.d.Response);
                if (data.d.Status.toLowerCase() == 'success') {
                    SaveCallBackData()
                } else {
                    alert($.trim(responseData.errorDetails))
                }
                //} else {
                //    alert("Invalid data.");
                //}
            } else {
                alert('Invalid data.')
                //alert(data.d.Message);
            }
        },
        failure: function (data) {
            alert('Something went wrong. Please contact administrator.')
        },
    })
}

var prodData
var benefitData
function GetSummaryData() {
    var productId = $('#hdProductid').val()
    $.ajax({
        type: 'POST',
        url: 'homepage.aspx/GetSummaryData',
        data: "{productId:'" + productId + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            //debugger
            //console.log(data)
            if (data.d != null) {
                prodData = data.d[0].OutputSummary
                benefitData = data.d[1].OutputSummary
                //$(prodData).each(function (i, dataFirst) {
                //    var proddetails = '<div class="col-4 p-0 mb-3">\
                //                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                //                            <p class="fl_14 NotoSans-Regular textClr_4">'+ dataFirst.Label+'</p>\
                //                        </div>'
                //    var result2 = masterData.d.DynamicKeywordList.Keywords;
                //    let result = result2.filter(o1 => prodData.some(o2 => o1.KeywordName.toUpperCase() === o2.Keyword.toUpperCase()));
                //    var proddetailsVal = '-';
                //    $(result).each(function (j, dataSecond) {
                //            if (dataFirst.Keyword.toUpperCase() == dataSecond.KeywordName.toUpperCase()) {
                //                proddetailsVal = dataSecond.DefaultValue
                //            }
                //    });
                //    proddetails += '<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                //                            <p class="fl_16 NotoSans-Regular bold textClr_3">'+ proddetailsVal + '</p>\
                //                        </div>\
                //                       </div>'

                //    $('#productDataId').append(proddetails)
                //});

                //$(benefitData).each(function (k, dataThird) {
                //    if (dataThird.Alignment == "L") {
                //        var Benefitleft = '<img src="' + dataThird.ImagePath+'" />\
                //                            <div class="col-12">\
                //                                <p>₹10,00,000</p>\
                //                                <p class="fl_12 NotoSans-Regular">'+ dataThird.Label+'</p>\
                //                            </div>'
                //        $('#benefitSumIdLeft').append(Benefitleft)
                //    } else {
                //        var BenefitRight = '<div class="col-12">\
                //                                <p class="fl_12 NotoSans-Regular">'+ dataThird.Label+'</p>\
                //                                <p class="fl_14 NotoSans-Regular bold">47,000 p.a</p>\
                //                            </div>'
                //        $('#benefitSumIdRight').append(BenefitRight)
                //    }
                //});
            } else {
            }
        },
        failure: function (data) {},
    })
}

function SaveCallBackData() {
    var callBack = {}
    callBack.Name = $('#NameId').val()
    callBack.MobileNo = $('#mobId').val()
    callBack.City = $('#ddlCity').val()
    callBack.Consent = true
    var productId = $('#hdProductId').val()
    var solnnamesel = localStorage['SolutionSelected']
    var PlanType = localStorage['PlanType']
    var PlanName = localStorage['PlanName']
    var LAGender = localStorage['LAGender']
    var LAAge = localStorage['LAAge']
    var PropoGender = localStorage['PropoGender']
    var PropoAge = localStorage['PropoAge']
    var accDeathBR = localStorage['accDeathBR']
    var SerIllR = localStorage['SerIllR']
    var criIllR = localStorage['criIllR']
    var accDisabBenR = localStorage['accDisabBenR']
    var temp = solnnamesel
    if (temp == undefined) {
    } else {
        dataLayer.push({
            event: 'PNB-benefitIllustrator-planSelection-planType',

            SolutionSelected: solnnamesel,

            planType: PlanType,

            planName: PlanName,

            assuredGender: LAGender,

            assuredAge: LAAge,

            proposerGender: PropoGender,

            proposerAge: PropoAge,

            PNBMetLifeAccidentalDeathBenefitRiderPlus: accDeathBR,

            PNBMetLifeSeriousIllnessRider: SerIllR,

            PNBMetLifeCriticalIllnessRider: criIllR,

            PNBMetLifeAccidentalDisabilityBenefitRider: accDisabBenR,

            state: $('#ddlCity').val().split(',')[1],

            city: $('#ddlCity').val().split(',')[0],

            category: 'PNB Benefit Illustrator',

            action: 'Submit',

            label: 'Get a call back form',
        })
    }

    $.ajax({
        type: 'POST',
        url: 'homepage.aspx/SaveCallBackData',
        data:
            "{callBackJson:'" +
            JSON.stringify(callBack) +
            "', productId:" +
            productId +
            '}',
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            if (data.d != null) {
                if (data.d.Status == 'Fail') {
                    alert(data.d.Message)
                } else {
                    $('#saveCallBackModal').modal('show')
                }
            }
        },
        failure: function (data) {},
    })
}

function PostProductData() {
    var ProdId = $('#hdProductid').val()
    temp = solnname
    if (temp == undefined) {
    } else {
        dataLayer.push({
            event: 'PNB-benefitIllustrator-buyNow',

            SolutionSelected: solnname.SolutionName,

            planType: planType,

            planName: $('#drdSelectPlan option:selected').text(),

            assuredGender: $('input[name="chkGender"]:checked')
                .next()
                .find('span:eq(1)')
                .text(),

            assuredAge: $('#lblLI_ENTRY_AGE')
                .text()
                .replace('years', '')
                .trim(),

            proposerGender: propGender,

            proposerAge: propAge,

            PNBMetLifeAccidentalDeathBenefitRiderPlus: accDeathBR,

            PNBMetLifeSeriousIllnessRider: serIllR,

            PNBMetLifeCriticalIllnessRider: criIllR,

            PNBMetLifeAccidentalDisabilityBenefitRider: accDisabBenR,

            category: 'PNB Benefit Illustrator',

            action: 'Buy Now',

            label: 'Benefit Summary',
        })
    }

    if (ProdId == 12003) {
        window.open(
            'https://online.pnbmetlife.com/meratermplan/?utm_source=website&utm_medium=Benefit_Illustration&utm_campaign=MMTP_BI',
            '_blank'
        )
    } else if (ProdId == 12047) {
        window.open(
            'https://online.pnbmetlife.com/meratermplanplus/?utm_source=website&utm_medium=Benefit_Illustration&utm_campaign=MMTPPlus_BI',
            '_blank'
        )
    } else {
        $.ajax({
            type: 'POST',
            url: 'homepage.aspx/PostProductData',
            data:
                "{quotationNo:'" +
                $('#HdnQuotationNo').val() +
                "', dsBIJson:'" +
                JSON.stringify(BidataVal) +
                "'}",
            contentType: 'application/json; charset=utf-8',
            datatype: 'json',
            async: 'true',
            success: function (data) {
                if (
                    data.d != null &&
                    data.d.Status.toLowerCase() === 'success'
                ) {
                    if ($.trim(data.d.Response) != '') {
                        var responseData = JSON.parse(data.d.Response)
                        window.open(responseData.continueJourneyLink)
                        // window.location.href = responseData.continueJourneyLink;
                    } else {
                        alert('Lead id not found.')
                    }
                } else {
                    alert('Something went wrong. Please contact administrator.')
                }
            },
            failure: function (data) {},
        })
    }
}

// Validate Product Parameter
function Validate(isbi, e) {
    //var channelid = $("#dynPR_CHANNEL").val();
    //if (channelid == "" || channelid == "-1") {
    //    $("#divError").show();
    //    document.getElementById("divError").innerHTML = "Due to technical issue BI cannot be generated. <br/> Please send us mail on indigohelp@bajajallianz.co.in with your contact no.";
    //    return false;
    //}

    showLoader()

    $('#HdnIsBI').val(isbi)
    if (isbi == 1) {
        GenerateBIPDF()
        return
    }
    var gettotalPerVal = $('#totalFund').text()
    if (gettotalPerVal != '100%') {
        $('#divError').css('display', 'block')
    }
    var getChildTotal = $('#totalChildFund').text()
    if (getChildTotal != '100%') {
        $('#divError').css('display', 'block')
    }

    if ($('#txtProposerDOB').css('display') == 'none') {
        $('#txtProposerDOB').val($('#txtAge').val())
        $('#txtProposerDOB').trigger('change')
        $('#ddlPROPOSER_GENDER').val($('#ddlLI_GENDER').val())
    }

    ClearValidation()

    var isvalid = checkvalueisempty()
    var validInput = invalidInput(isvalid)
    //var validAgeInput=ValidateAgeInputs();

    if (isvalid == true && validInput == true) {
        // If isvalid == true and validInput == true then product parameter will save in arrParam Array.

        var ProdId = $('#hdProductid').val()
        var PT =
            $('#txtPT').css('display') == 'none' || $('#txtPT').is(':disabled')
                ? $('#ddlPT').css('display') == 'none'
                    ? 0
                    : $('#ddlPT').val()
                : $('#txtPT').val()
        var PPT =
            $('#txtPPT').css('display') == 'none' ||
            $('#txtPPT').is(':disabled')
                ? $('#ddlPPT').css('display') == 'none'
                    ? 0
                    : $('#ddlPPT').val()
                : $('#txtPPT').val()
        var PTDisplay =
            $('#txtPT').css('display') == 'none'
                ? $('#ddlPT').css('display') == 'none'
                    ? 'NA'
                    : $('#ddlPT :selected').text()
                : $('#txtPT').val()
        var PPTDisplay =
            $('#txtPPT').css('display') == 'none'
                ? $('#ddlPPT').css('display') == 'none'
                    ? 'NA'
                    : $('#ddlPPT :selected').text()
                : $('#txtPPT').val()
        var SameProposer = $('#ProposerSection').hasClass('hide')
        var Mode = $('#dynInput_Mode .activeModeBtn').val()
        var Age = calculateAge($('#txtAge').val())
        var ProposerAge = SameProposer
            ? Age
            : calculateAge($('#txtProposerDOB').val())

        var language = $('#language').val()
        var ProposerState = '0'
        var PersonState = '0'
        var GSTIN = ''
        var gstinNumberVal = ''

        var agentId = ''
        var mobileNo = ''
        //var emailId = '';
        var pincode = ''

        var Gender = $('input[name="chkGender"]:checked').val()
        var NRIResident = $(
            "input[type='radio'][name='yesNotoggleNRI']:checked"
        ).val()
        var NRIAccount = $(
            "input[type='radio'][name='chkNRIAccountOther']:checked"
        ).val()
        var NRIAddress = $(
            "input[type='radio'][name='chkNRIAddressOther']:checked"
        ).val()

        var ProposerGender = SameProposer
            ? Gender
            : $('input[name="chkGenderProposer"]:checked').val()
        var options = CombineOptions()
        var OptionId = options[0]
        var OptionValues = options[1]

        var SA =
            $('#txtSA').parent().parent().css('display') == 'none'
                ? $('#ddlPR_SA').css('display') == 'none'
                    ? 0
                    : $('#ddlPR_SA').val()
                : $('#txtSA').val().split(',').join('')
        var MP =
            $('#txtMP').parent().parent().css('display') == 'none'
                ? $('#ddlPR_MP').css('display') == 'none'
                    ? 0
                    : $('#ddlPR_MP').val()
                : $('#txtMP').val().split(',').join('')
        var AP =
            $('#txtAP').parent().parent().css('display') == 'none'
                ? $('#ddlPR_AP').css('display') == 'none'
                    ? 0
                    : $('#ddlPR_AP').val()
                : $('#txtAP').val().split(',').join('')
        var MI =
            $('#txtMI').parent().parent().css('display') == 'none'
                ? $('#ddlPR_MI').css('display') == 'none'
                    ? 0
                    : $('#ddlPR_MI').val()
                : $('#txtMI').val().split(',').join('')
        MI =
            Masters[0].InputOutputFields.MI == 1
                ? '#txtMI'.val().split(',').join('')
                : Masters[0].InputOutputFields.MI == 3
                  ? $('#ddlPR_MI').val()
                  : ''
        var SAMF =
            $('#txtSAMF').parent().parent().css('display') == 'none'
                ? $('#ddlPR_SAMF').css('display') == 'none'
                    ? 0
                    : $('#ddlPR_SAMF').val()
                : $('#txtSAMF').val().split(',').join('')

        AnnualPremium = 0.0
        ModalPremium = 0.0
        LoadAnnPrems = 0.0
        SumAnnualPremium = 0.0
        SumModalPremium = 0.0
        SumLoadAnnPrems = 0.0
        SumAnnHealthPrem = 0.0
        SumModHealthPrem = 0.0

        if (
            NRIResident == 'Yes' &&
            NRIAddress == 'Yes' &&
            NRIAccount == 'Yes'
        ) {
            NRI_GST_WAIVER = '1'
        } else {
            NRI_GST_WAIVER = '0'
        }

        errcount = 0
        var arrParam = new Array()
        arrParam.push({ key: '@LI_ENTRY_AGE', value: Age })
        arrParam.push({
            key: '@LI_DOB',
            value: moment($('#txtAge').val(), 'DD-MM-YYYY').format(
                'DD MMM YYYY'
            ),
        })
        arrParam.push({ key: '@LI_GENDER', value: Gender })
        arrParam.push({ key: '@LI_STATE', value: ProposerState })
        arrParam.push({ key: '@COMPANY_STATE', value: PersonState })
        arrParam.push({ key: '@GSTIN', value: GSTIN })
        arrParam.push({ key: '@GSTIN_Number', value: gstinNumberVal })
        arrParam.push({ key: '@PROPOSER_AGE', value: ProposerAge })
        arrParam.push({ key: '@PROPOSER_GENDER', value: ProposerGender })
        arrParam.push({ key: '@SameProposer', value: SameProposer })
        arrParam.push({ key: '@INPUT_MODE', value: Mode })
        arrParam.push({ key: '@DISPLAY_INPUT_MODE', value: Mode })
        arrParam.push({ key: '@PR_ID', value: ProdId })
        arrParam.push({ key: '@OPTIONS', value: OptionId })
        arrParam.push({ key: '@OptionValues', value: OptionValues })
        arrParam.push({ key: '@PR_PT', value: PT })
        arrParam.push({ key: '@PR_PPT', value: PPT })
        arrParam.push({ key: '@DISPLAY_PR_PT', value: PTDisplay })
        arrParam.push({ key: '@DISPLAY_PR_PPT', value: PPTDisplay })
        arrParam.push({ key: '@AGENT_ID', value: agentId })
        arrParam.push({ key: '@LI_MOBILENO', value: mobileNo })
        // arrParam.push({ key: '@LI_EMAILID', value: emailId });
        arrParam.push({ key: '@KFD', value: language })
        arrParam.push({ key: '@Pincode', value: pincode })

        arrParam.push({ key: '@PR_ANNPREM', value: AP })
        arrParam.push({ key: '@PR_MI', value: MI })
        arrParam.push({ key: '@PR_SA', value: SA })
        arrParam.push({ key: '@PR_SAMF', value: SAMF })
        arrParam.push({ key: '@PR_ModalPrem', value: MP })
        arrParam.push({ key: '@FreezeDate', value: $('#hdnFreezeDate').val() })

        arrParam.push({ key: '@NRI_GST_WAIVER', value: NRI_GST_WAIVER })

        // Stored Product Dynamic Control Div Input Field Value in ArrParam
        $('#dynamiccontrol')
            .find('input')
            .each(function () {
                var radioid = this.id.substring(3)
                if ($(this).hasClass('dynDate')) {
                    var id = this.id.substring(3)
                    var val = $(this).val()
                    arrParam.push({
                        key: '@' + id,
                        value: moment(val, 'DD-MM-YYYY').format('DD MMM YYYY'),
                    })
                } else if ($(this).hasClass('dynDOB')) {
                    var id = this.id.substring(3)
                    var val = $('#lbl' + this.id).html()
                    arrParam.push({ key: '@' + id, value: val })
                } else if ($(this).hasClass('dynRadio_' + radioid)) {
                    var id = this.id.substring(3)
                    var val = $('input[name="' + radioid + '"]:checked').val()
                    if (!Object.keys(arrParam).includes('@' + id))
                        arrParam.push({ key: '@' + id, value: val })
                } else if ($(this).is(':checkbox')) {
                    var id = this.id.substring(3)
                    var val = $(this).is(':checked') ? 1 : 0
                    arrParam.push({ key: '@' + id, value: val })
                } else {
                    var id = this.id.substring(3)
                    var val = $(this).val()
                    if (dynkeyInputName == '@' + id) {
                        if ($(this).is(':visible')) {
                            arrParam.push({ key: '@' + id, value: val })
                        }
                    } else {
                        arrParam.push({ key: '@' + id, value: val })
                    }
                }
            })

        // Stored Product Dynamic Control Div Select Field Value in ArrParam
        $('#dynamiccontrol')
            .find('select')
            .each(function () {
                var id = this.id.substring(3)
                var val = $(this).val()
                arrParam.push({ key: '@' + id, value: val })
            })

        // Stored Product Reverse Calculation Input Field Value in ArrParam
        $('#dynRenderField')
            .find('input')
            .each(function () {
                if ($(this).hasClass('dynDate')) {
                    var id = this.id.substring(3)
                    var val = $(this).val()
                    arrParam.push({ key: '@' + id, value: val })
                } else if ($(this).hasClass('dynDOB')) {
                    var id = this.id.substring(3)
                    var val = $('#lbl' + this.id).html()
                    arrParam.push({ key: '@' + id, value: val })
                } else if ($(this).is(':checkbox')) {
                    var id = this.id.substring(3)
                    var val = $(this).is(':checked') ? 1 : 0
                    arrParam.push({ key: '@' + id, value: val })
                } else {
                    var id = this.id.substring(3)
                    var val = $(this).val()
                    if (val == '') val = 0
                    arrParam.push({ key: '@' + id, value: val })
                }
            })

        // Stored Product Reverse Calculation Select Field Value in ArrParam
        $('#dynRenderField')
            .find('select')
            .each(function () {
                var id = this.id.substring(3)
                var val = $(this).val()
                arrParam.push({ key: '@' + id, value: val })
            })

        //if (!$("#ddlPR_EMRID").is(":hidden")) {
        //    var id = "PR_EMRID";
        //    var val = $($("#ddlPR_EMRID")).val();
        //    arrParam.push({ key: '@' + id, value: val });
        //}

        //if (!$("#ddlPR_FLATEXTRAID").is(":hidden")) {
        //    var id = "PR_FLATEXTRAID";
        //    var val = $($("#ddlPR_FLATEXTRAID")).val();
        //    arrParam.push({ key: '@' + id, value: val });
        //}
        var fundstval = $('#ddlFundStrategy option:selected').val()
        if (fundstval == '4') {
            for (var i = 0; i < modalMainArray.length; i++) {
                arrParam.push({
                    key:
                        'Trf_' +
                        '_' +
                        modalMainArray[i].category +
                        '_' +
                        modalMainArray[i].key +
                        '_id',
                    value: modalMainArray[i].key,
                })
                arrParam.push({
                    key:
                        'Trf_' +
                        '_' +
                        modalMainArray[i].category +
                        '_' +
                        modalMainArray[i].key +
                        '_value',
                    value: modalMainArray[i].value,
                })
            }
        }
        var fj = 1
        var fundPerProd = ''
        // Stored Fund Details
        $('#fundDiv .FundValueDropDwn').each(function () {
            fundPerProd = $(this).val() | 0
            var fundname = $(this).attr('datafundname')
            var fundid = $(this).attr('datafundid')

            if (fundid != '') {
                arrParam.push({ key: 'FundId' + fj, value: fundid })
                if ($(this).parents('div').hasClass('hide') != true) {
                    arrParam.push({ key: 'FundPer' + fj, value: fundPerProd })
                } else {
                    arrParam.push({ key: 'FundPer' + fj, value: '0' })
                }
                arrParam.push({ key: 'FundName' + fj, value: fundname })

                fj++
            }
        })

        for (var i = 1; i <= AgeCount; i++) {
            arrParam.push({
                key: '@PWFA_' + i,
                value: $('#txtFromAge_' + i).val(),
            })
            arrParam.push({
                key: '@PWTA_' + i,
                value: $('#txtToAge_' + i).val(),
            })
            arrParam.push({
                key: '@PWAmt_' + i,
                value: $('#txtAmount_' + i).val(),
            })
        }

        if (
            Masters[0].FundStrategy.length > 0 &&
            $.trim($('#ddlFundStrategy').val()) !== ''
        ) {
            arrParam.push({
                key: '@FUNDSTRATEGYID',
                value: $('#ddlFundStrategy').val(),
            })
        }

        var data = Masters[0].DynamicKeywordList
        var json1 = data.Keywords
        for (var i = 0; i < json1.length; ++i) {
            var KeywordName = json1[i].KeywordName.replace('@', '')
            var OnlyForUnder = json1[i].OnlyForUnderwriter
            var DefaultValue = json1[i].DefaultValue

            if (OnlyForUnder) {
                if (ParentProductID == 12023) {
                    if (KeywordName.toUpperCase() == 'PRIMARY_UW') {
                        DefaultValue = $('#dynPRIMARY_UW').is(':hidden')
                            ? '2'
                            : $('#dynPRIMARY_UW').val()
                    } else if (KeywordName.toUpperCase() == 'SPOUSE_UW') {
                        DefaultValue = $('#dynSPOUSE_UW').is(':hidden')
                            ? '2'
                            : $('#dynSPOUSE_UW').val()
                    }
                }
                arrParam.push({ key: '@' + KeywordName, value: DefaultValue })
            }
        }

        var PWPer8 = []
        var PWPer4 = []

        for (var i = 6; i <= PT; i++) {
            PWPer4.push($('#Amt4' + i).val())
            PWPer8.push($('#Amt8' + i).val())
        }

        arrParam.push({ key: '@PW8Value', value: PWPer8.toString() })
        arrParam.push({ key: '@PW4Value', value: PWPer4.toString() })

        var PWYear = []
        var PWPer = []

        for (var sr = 1; sr < 10; sr = sr + 2) {
            var sel1 = 'sel' + sr
            var sel2 = 'sel' + (sr + 1)
            var per1 = 'Per' + (sr + 1) / 2

            if ($('#' + sel1).val() != '0') {
                for (
                    var i = Number($('#' + sel1).val());
                    i <= Number($('#' + sel2).val());
                    i++
                ) {
                    if (i == 0) continue

                    PWYear.push(i)
                    PWPer.push($('#' + per1).val())
                }
            }
        }

        arrParam.push({ key: '@PWYear', value: PWYear.toString() })
        arrParam.push({ key: '@PWPercentage', value: PWPer.toString() })

        var i = 0
        // Stored Option Value
        while (true) {
            var ddlopt = $('#ddlOpt' + i)
            if (typeof $('#ddlOpt' + i).val() === 'undefined') {
                break
            }

            if (
                !(typeof $('#txtOption' + i).val() === 'undefined') &&
                $('#txtOption' + i).hasClass('DOB') &&
                !$('#txtOption1').is(':disabled')
            ) {
                /*arrParam.push({ key: '@DISPLAY_OPTION_VALUE_' + (i + 1), value: $("#txtOption" + i).val() });*/
                arrParam.push({
                    key: '@DISPLAY_OPTION_VALUE_' + (i + 1),
                    value: moment(
                        $('#txtOption' + i).val(),
                        'DD-MM-YYYY'
                    ).format('DD MMM YYYY'),
                })
            } else
                arrParam.push({
                    key: '@DISPLAY_OPTION_VALUE_' + (i + 1),
                    value: '',
                })

            i++
        }

        var RiderIds = ''
        var RiderSAs = ''
        i = 0
        // Stored Rider Value
        while (true) {
            var RiderId = $('#rdSeq' + i).val()
            if (typeof RiderId === 'undefined') {
                break
            }

            var SA = $('#rSA' + RiderId)
                .val()
                .split(',')
                .join('')
            var chkWOP =
                $('#chkWOP' + RiderId).length > 0 &&
                $('#chkWOP' + RiderId).is(':checked')
            var emr = $('#dyn_' + RiderId + '_RD_EMR').val()
            var flat = $('#dyn_' + RiderId + '_RD_FLAT').val()

            if (chkWOP) {
                arrParam.push({ key: '@RD_ID_' + RiderId, value: RiderId })
                arrParam.push({ key: '@RD_SA_' + RiderId, value: '0' })
                if ($('#divRDPT_' + RiderId + '').css('display') == 'block') {
                    arrParam.push({
                        key: '@RD_PT_' + RiderId,
                        value: $('#RDPT_' + RiderId + '').val(),
                    })
                }
                if ($('#divRDPPT_' + RiderId + '').css('display') == 'block') {
                    arrParam.push({
                        key: '@RD_PPT_' + RiderId,
                        value: $('#RDPPT_' + RiderId + '').val(),
                    })
                }
            } else if (SA == '') {
                $('#rPT' + RiderId).val('')
                $('#rPPT' + RiderId).val('')
                $('#rMP' + RiderId).val('')
                i++
                continue
            } else {
                arrParam.push({ key: '@RD_ID_' + RiderId, value: RiderId })
                arrParam.push({ key: '@RD_SA_' + RiderId, value: SA })
                if ($('#divRDPT_' + RiderId + '').css('display') == 'block') {
                    arrParam.push({
                        key: '@RD_PT_' + RiderId,
                        value: $('#RDPT_' + RiderId + '').val(),
                    })
                }
                if ($('#divRDPPT_' + RiderId + '').css('display') == 'block') {
                    arrParam.push({
                        key: '@RD_PPT_' + RiderId,
                        value: $('#RDPPT_' + RiderId + '').val(),
                    })
                }
            }

            var dynConInput = $('#dynamiccontrol_' + RiderId).find('input')
            var dynConSel = $('#dynamiccontrol_' + RiderId).find('select')

            if (dynConInput.length != 0) {
                for (var k = 0; k < dynConInput.length; k++) {
                    var id = dynConInput[k].id
                    var val = $(dynConInput[k]).val()
                    if (val == '') {
                        val = 0
                    }
                    arrParam.push({ key: '@' + id, value: val })
                }
            }

            if (dynConSel.length != 0) {
                for (var k = 0; k < dynConSel.length; k++) {
                    var id = dynConSel[k].id
                    var val = $(dynConSel[k]).val()
                    arrParam.push({ key: '@' + id, value: val })
                }
            }

            var dynOptInput = $('#optionDiv_' + RiderId).find('input')
            var dynOptSel = $('#optionDiv_' + RiderId).find('select')
            if (dynOptInput.length != 0) {
                for (var k = 0; k < dynOptInput.length; k++) {
                    var id = $(dynOptInput[k]).attr('data-opt')
                    var val = $(dynOptInput[k]).val()
                    arrParam.push({ key: '@' + id + '_' + RiderId, value: val })
                }
            }

            if (dynOptSel.length != 0) {
                for (var k = 0; k < dynOptSel.length; k++) {
                    var id = $(dynOptSel[k]).attr('data-opt')
                    var val = $(dynOptSel[k]).val()
                    arrParam.push({ key: '@' + id, value: val })
                }
            }

            var dynUnderInput = $('#underwritingcontrol_' + RiderId).find(
                'input'
            )
            var dynUnderSel = $('#underwritingcontrol_' + RiderId).find(
                'select'
            )

            if (dynUnderInput.length != 0) {
                for (var k = 0; k < dynUnderInput.length; k++) {
                    var id = dynUnderInput[k].id
                    var val = $(dynUnderInput[k]).val()
                    if (val == '') {
                        val = 0
                    }
                    arrParam.push({ key: '@' + id, value: val })
                }
            }

            if (dynUnderSel.length != 0) {
                for (var k = 0; k < dynUnderSel.length; k++) {
                    var id = dynUnderSel[k].id
                    var val = $(dynUnderSel[k]).val()
                    arrParam.push({ key: '@' + id, value: val })
                }
            }

            i++
        }

        if (arrParam.filter((x) => x.value == '13001').length > 0) {
            accDeathBR = 'Y'
        } else {
            accDeathBR = 'N'
        }
        if (arrParam.filter((x) => x.value == '13002').length > 0) {
            serIllR = 'Y'
        } else {
            serIllR = 'N'
        }
        if (arrParam.filter((x) => x.value == '13003').length > 0) {
            criIllR = 'Y'
        } else {
            criIllR = 'N'
        }
        if (arrParam.filter((x) => x.value == '13004').length > 0) {
            accDisabBenR = 'Y'
        } else {
            accDisabBenR = 'N'
        }

        $('.benProdName').text($('#hdProductName').val())
        $('#UIN_Id').text(ProductUIN)
        var today = new Date()
        var dd = String(today.getDate()).padStart(2, '0')
        var mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
        var yyyy = today.getFullYear()

        today = dd + '-' + mm + '-' + yyyy
        $('.QuoteDate').text(today)
        var ids = arrParam.map((o) => o.key)
        var arrParam = arrParam.filter(
            ({ key }, index) => !ids.includes(key, index + 1)
        )
        $.ajax({
            type: 'POST',
            url: 'HomePage.aspx/validate', // Call Validate method for validate Data.
            data: "{Param:'" + JSON.stringify(arrParam) + "'}",
            contentType: 'application/json; charset=utf-8',
            datatype: 'json',
            async: 'true',
            success: function (data) {
                SummaryData = []
                ValidateBIData = data.d
                var TotalError = 0
                var isbigenerate = 0
                document.getElementById('divError').innerHTML = ''
                $('#divErrorProdInfo').html('')
                $('#divErrorPersonalDetails').html('')

                for (var no = 0; no < data.d.length; no++) {
                    var valid = data.d[no]
                    if (no == 0) {
                        if (valid.FailedCount > 0) {
                            // If Failed Count greater than 0 then it will shows an error
                            if ($('#riderSection').is(':visible')) {
                                $('#divError').insertAfter(
                                    $('#riderSection div:first')
                                )
                            } else {
                                $('#divError').insertAfter(
                                    $('#ProdInfoSection div:first')
                                )
                            }
                            $('#divError').show()
                            TotalError += valid.FailedCount
                            /*document.getElementById("divError").innerHTML = "Validation Error. Please check the inputs again. <br/>";*/
                            document.getElementById('divError').innerHTML +=
                                valid.GeneralError +
                                (valid.GeneralError == '' ? '' : '<br/>')
                            for (
                                var i = 0;
                                i < valid.ErrorMessage.length;
                                i++
                            ) {
                                var kwd = valid.ErrorMessage[i].Key.replace(
                                    /^@|@$/g,
                                    ''
                                )
                                var value = valid.ErrorMessage[i].Value

                                if (
                                    $('.err' + kwd).length > 0 &&
                                    $('.err' + kwd)
                                        .parents('.annual')
                                        .is(':visible') &&
                                    !$('.err' + kwd).is(':disabled')
                                ) {
                                    $('.err' + kwd).addClass('errorinputbox')
                                    $('.err' + kwd).attr(
                                        'data-bs-original-title',
                                        value
                                    )
                                    $('.err' + kwd).attr(
                                        'data-bs-toggle',
                                        'tooltip'
                                    )
                                    $('.err' + kwd).attr('data-color', 'danger')
                                }
                                //else if ($(".err" + kwd).length > 0 || $(".err" + kwd).parents('.annual').is(':visible') && !$(".err" + kwd).is(':disabled')) {
                                //    if (value.includes("Minimum Sum Assured Multiple")) {
                                //        $('#divErrorProdInfo').css('display', 'block');
                                //        document.getElementById("divErrorProdInfo").innerHTML += value + "</br>";
                                //    }
                                //    else if (value.includes("Maximum Sum Assured for")) {
                                //        $('#divErrorProdInfo').css('display', 'block');
                                //        document.getElementById("divErrorProdInfo").innerHTML += value + "</br>";
                                //    }
                                //    else {
                                //        $(".err" + kwd).addClass("errorinputbox");
                                //        $(".err" + kwd).attr("data-bs-original-title", value);
                                //        $(".err" + kwd).attr("data-bs-toggle", "tooltip");
                                //        $(".err" + kwd).attr("data-color", "danger");
                                //        $('#leftArrowModeInfo > span').trigger('click');
                                //        if (value.includes("Smart Platinum Plus")) {
                                //            $('#divErrorProdInfo').css('display', 'block');
                                //            document.getElementById("divErrorProdInfo").innerHTML += value + "</br>";
                                //        }
                                //        else if (value.includes("Ensuring Multiplier")) {
                                //            $('#divErrorProdInfo').css('display', 'block');
                                //            document.getElementById("divErrorProdInfo").innerHTML += value + "</br>";
                                //        }
                                //    }

                                //}
                                else {
                                    if (
                                        valid.ErrorMessage[i].Key ==
                                            'LI_ENTRY_AGE' ||
                                        valid.ErrorMessage[i].Key ==
                                            '@PROPOSER_AGE'
                                    ) {
                                        $('#leftArrowProdInfo > span').trigger(
                                            'click'
                                        )
                                        $('#divErrorPersonalDetails').css(
                                            'display',
                                            'block'
                                        )
                                        document.getElementById(
                                            'divErrorPersonalDetails'
                                        ).innerHTML += value + '</br>'
                                    } else {
                                        $('#leftArrowModeInfo > span').trigger(
                                            'click'
                                        )
                                        $('#divErrorProdInfo').css(
                                            'display',
                                            'block'
                                        )
                                        document.getElementById(
                                            'divErrorProdInfo'
                                        ).innerHTML += value + '</br>'
                                    }
                                }
                            }
                            $(
                                '#leftArrowProdInfo, #benefitSection, #benefitDiv'
                            ).addClass('hide')
                            if ($('#ProdInfoSection').is(':visible')) {
                                $('#leftArrowProdInfo').removeClass('hide')
                            }

                            $('[data-toggle="tooltip"]').tooltip()
                        } else {
                            sumMP = ModalPremium = Math.round(
                                Number(valid.ModalPremium)
                            )

                            $('.premVal').html(
                                '<span class="fa fa-inr rupee"></span>₹' +
                                    (
                                        Math.round(ModalPremium * 100) / 100
                                    ).toLocaleString('en-IN')
                            )
                            /*$('.prem1Val').html('<span class="fa fa-inr rupee"></span>₹' + (Math.round(valid.Tax * 100) / 100).toLocaleString('en-IN'))*/
                            $('.prem1Val').html(
                                '<span class="fa fa-inr rupee"></span>₹' +
                                    Math.round(valid.Tax).toLocaleString(
                                        'en-IN'
                                    )
                            )
                            /*$('.prem2Val').html('<span class="fa fa-inr rupee"></span>₹' + Math.ceil(valid.ModalPremium + valid.Tax).toLocaleString('en-IN'))*/
                            $('.prem2Val').html(
                                '<span class="fa fa-inr rupee"></span>₹' +
                                    Math.round(
                                        valid.ModalPremium + valid.Tax
                                    ).toLocaleString('en-IN')
                            )

                            document.getElementById('ageId').value =
                                valid.AgeMasterId
                            sumAP = Math.round(Number(valid.AnnualPremium))
                            AnnualPremium = Math.round(
                                Number(valid.AnnualPremium)
                            )
                            sumMP = ModalPremium = Math.round(
                                Number(valid.ModalPremium)
                            )
                            sumTax = Number(valid.Tax)
                            sumMPTax = parseInt(
                                Math.round(
                                    Number(valid.ModalPremium) + valid.Tax
                                )
                            )
                            LoadAnnPrems = Number(valid.LoadAnnPrems)

                            //if (!$("#txtPT").is(":hidden") && $("#txtPT").is(":disabled")) {
                            //    $("#txtPT").val(valid.PT);
                            //}
                            //if (!$("#txtPPT").is(":hidden") && $("#txtPPT").is(":disabled")) {
                            //    $("#txtPPT").val(valid.PPT);
                            //}

                            //if (!$("#txtMP").is(":hidden") && $("#txtMP").is(":disabled")) {

                            //    $('#txtMP').val(Math.round(Number(valid.ModalPremium)).toLocaleString('en-IN'));
                            //}
                            //else {
                            //    if ($(window).width() < 768) {
                            //        $('#txtMP').val(Math.round(Number(valid.ModalPremium)));
                            //    }
                            //    else {
                            //        $('#txtMP').val(Math.round(Number(valid.ModalPremium)).toLocaleString('en-IN'));
                            //    }
                            //}

                            //if (!$("#txtAP").is(":hidden") && $("#txtAP").is(":disabled")) {
                            //    $('#txtAP').val(Math.round(Number(valid.AnnualPremium)).toLocaleString('en-IN'));
                            //}
                            //else {
                            //    $('#txtAP').val(Math.round(Number(valid.AnnualPremium)).toLocaleString('en-IN'));
                            //}

                            //if (!$("#txtSA").is(":hidden") && $("#txtSA").is(":disabled")) {
                            //    $('#txtSA').val(Math.round(Number(valid.SA)).toLocaleString('en-IN'));
                            //}
                            //else {
                            //    $('#txtSA').val(Number(valid.SA));
                            //}

                            //if (!$("#txtMI").is(":hidden") && $("#txtMI").is(":disabled")) {
                            //    $('#txtMI').val(Math.round(Number(valid.MonthlyIncome)).toLocaleString('en-IN'));
                            //}
                            //else {
                            //    $('#txtMI').val(Math.round(Number(valid.MonthlyIncome)).toLocaleString('en-IN'));
                            //}

                            $('#ModeDisc').val(Number(valid.ModeDisc))
                            $('#ModeFreq').val(Number(valid.ModeFreq))
                            $('#txtSAMF').val(Number(valid.SAMF))
                            $('#txtMP').trigger('keyup')
                            $('#txtAP').trigger('keyup')
                            $('#txtSA').trigger('keyup')
                            $('#txtMI').trigger('keyup')
                            $('#btnGenerateBI').style = 'display: block'

                            $('#riderandbi').html('')
                            var HtmlGenerate = ''

                            HtmlGenerate += '<tr>'
                            HtmlGenerate +=
                                '<td style="width: 30%;">' +
                                $('#hdProductName').val() +
                                '</td>'
                            HtmlGenerate +=
                                '<td style="width: 15%;" class="text-right table-value hide-mobile hide"><span class="fa fa-inr"></span>' +
                                (Math.round(AnnualPremium * 100) / 100).toFixed(
                                    2
                                ) +
                                '</td>'
                            HtmlGenerate +=
                                '<td style="width: 15%;" class="text-right table-value"><span class="fa fa-inr"></span>' +
                                (Math.round(ModalPremium * 100) / 100).toFixed(
                                    2
                                ) +
                                '</td>'
                            HtmlGenerate +=
                                '<td style="width: 15%;" class="text-right table-value hide-table hide-mobile"><span class="fa fa-inr"></span>' +
                                (Math.round(valid.Tax * 100) / 100).toFixed(2) +
                                '</td>'
                            HtmlGenerate +=
                                '<td style="width: 23%;" class="text-right table-value"><span class="fa fa-inr"></span>' +
                                Math.ceil(valid.ModalPremium + valid.Tax) +
                                '</td>'
                            HtmlGenerate += '<tr>'
                            SummaryData.push({
                                ProductId: ProductId,
                                AnnualPremium: AnnualPremium,
                                ModalPremium: ModalPremium,
                                Tax: Number(valid.Tax),
                                Total: Math.round(
                                    valid.ModalPremium + valid.Tax
                                ),
                            })
                            $('#riderandbi').append(HtmlGenerate)

                            //$('[data-toggle="tooltip"]').tooltip('destroy');

                            $('.main-content .errorInput').each(function () {
                                $(this).removeClass('errorInput')
                                $(this).removeAttr('title')
                                $(this).removeAttr('data-toggle')
                                $(this).removeAttr('data-original-title')
                            })

                            if (
                                $('#totalFund').is(':visible') &&
                                $('#totalFund').html() != '100%'
                            ) {
                                document.getElementById('divError').innerHTML +=
                                    'Sum of Funds must be 100%<br/>'
                                hideLoader()
                                return
                            }
                            if (
                                $('#totalFund_3').is(':visible') &&
                                $('#totalFund_3').html() != '100%'
                            ) {
                                document.getElementById('divError').innerHTML +=
                                    'Sum of Funds must be 100%<br/>'
                                hideLoader()
                                return
                            }

                            isbigenerate = $('#HdnIsBI').val()
                            $(
                                '#leftArrowProdInfo, #benefitSection, #benefitDiv'
                            ).removeClass('hide')
                        }
                    } else {
                        if (valid.FailedCount > 0) {
                            // If Failed Count greater than 0 then it will shows an error
                            if ($('#riderSection').is(':visible')) {
                                $('#divError').insertAfter(
                                    $('#riderSection div:first')
                                )
                            } else {
                                $('#divError').insertAfter(
                                    $('#ProdInfoSection div:first')
                                )
                            }
                            $('#divError').show()
                            TotalError += valid.FailedCount
                            /*document.getElementById("divError").innerHTML = "Validation Error. Please check the inputs again. <br/>";*/
                            document.getElementById('divError').innerHTML +=
                                valid.GeneralError +
                                (valid.GeneralError == '' ? '' : '<br/>')

                            for (
                                var i = 0;
                                i < valid.ErrorMessage.length;
                                i++
                            ) {
                                var value = valid.ErrorMessage[i].Value
                                if (value.includes('Minimum Sum Assured')) {
                                    $('#err_rSA_' + valid.ProductId).append(
                                        '<div class="pt-1 m-t-1per red fl_12">' +
                                            value +
                                            '</div>'
                                    )
                                } else if (
                                    value.includes('Rider Premium Paying Term')
                                ) {
                                    $('#err_RDPPT_' + valid.ProductId).append(
                                        '<div class="pt-1 m-t-1per red fl_12">' +
                                            value +
                                            '</div>'
                                    )
                                } else if (
                                    value.includes('Rider Policy Term')
                                ) {
                                    $('#err_RDPT_' + valid.ProductId).append(
                                        '<div class="pt-1 m-t-1per red fl_12">' +
                                            value +
                                            '</div>'
                                    )
                                } else {
                                    $('#err_rSA_' + valid.ProductId).append(
                                        '<div class="pt-1 m-t-1per red fl_12">' +
                                            value +
                                            '</div>'
                                    )
                                }
                            }
                            $('#ageId' + valid.ProductId).val('')
                            $('#divSummary').css('display', 'none')
                            $('#showSummery').addClass('hide')
                            $(
                                '#leftArrowProdInfo, #benefitSection, #benefitDiv'
                            ).addClass('hide')
                            if ($('#ProdInfoSection').is(':visible')) {
                                $('#leftArrowProdInfo').removeClass('hide')
                            }
                        } else {
                            $('#homePage_1').addClass('hide')
                            $('#homePage_2').addClass('hide')
                            $('#homePage_3').addClass('hide')
                            $('#preArrowBasicInfo').addClass('hide')
                            $(
                                '#leftArrowProdInfo, #benefitSection, #benefitDiv'
                            ).removeClass('hide')
                            $('#rPT' + valid.ProductId).val(valid.PT)
                            $('#rPPT' + valid.ProductId).val(valid.PPT)
                            $('#rMP' + valid.ProductId).val(valid.ModalPremium)
                            $('#rdTax' + valid.ProductId).val(valid.Tax)
                            $('#rdTax2' + valid.ProductId).val(valid.Tax_2)
                            $('#rSA' + valid.ProductId).val(
                                $('#rSA' + valid.ProductId).val() == ''
                                    ? valid.SA
                                    : $('#rSA' + valid.ProductId).val()
                            )
                            $('#rdAnnPrem' + valid.ProductId).val(
                                valid.AnnualPremium
                            )

                            $('#ageId' + valid.ProductId).val(valid.AgeMasterId)
                            SumAnnualPremium =
                                Number(SumAnnualPremium) +
                                Number(valid.AnnualPremium)
                            SumModalPremium =
                                Number(SumModalPremium) +
                                Number(valid.ModalPremium)
                            SumLoadAnnPrems =
                                Number(SumLoadAnnPrems) +
                                Number(valid.LoadAnnPrems)
                            SumAnnHealthPrem =
                                Number(SumAnnHealthPrem) +
                                (valid.Platform == '8'
                                    ? Number(valid.AnnualPremium)
                                    : 0)
                            SumModHealthPrem =
                                Number(SumModHealthPrem) +
                                (valid.Platform == '8'
                                    ? Number(valid.ModalPremium)
                                    : 0)

                            sumAP =
                                sumAP + Math.round(Number(valid.AnnualPremium))
                            sumMP = sumMP + Number(valid.ModalPremium)
                            sumTax = sumTax + Number(valid.Tax)
                            sumMPTax =
                                sumMPTax +
                                parseInt(
                                    Math.round(valid.ModalPremium + valid.Tax)
                                )

                            var RiderName = $(
                                '#ridername' + valid.ProductId
                            ).val()
                            var HtmlGenerate = ''

                            if (hdRiderTr != true) {
                                HtmlGenerate += '<tr class="riderTr">'
                                HtmlGenerate +=
                                    '<td style="width: 35%;">' +
                                    RiderName +
                                    '</td>'
                                HtmlGenerate +=
                                    '<td style="width: 15%;" class="text-right table-value">' +
                                    (valid.Platform != 13
                                        ? '<span class="fa fa-inr"></span> ' +
                                          (
                                              Math.round(
                                                  valid.ModalPremium * 100
                                              ) / 100
                                          ).toFixed(2)
                                        : '') +
                                    '</td>'
                                HtmlGenerate +=
                                    '<td style="width: 15%;" class="text-right table-value hide-mobile">' +
                                    (valid.Platform != 13
                                        ? '<span class="fa fa-inr"></span> ' +
                                          (
                                              Math.round(valid.Tax * 100) / 100
                                          ).toFixed(2)
                                        : '') +
                                    '</td>'
                                HtmlGenerate +=
                                    '<td style="width: 20%;" class="text-right table-value">' +
                                    (valid.Platform != 13
                                        ? '<span class="fa fa-inr"></span> ' +
                                          (
                                              Math.round(
                                                  (valid.ModalPremium +
                                                      valid.Tax) *
                                                      100
                                              ) / 100
                                          ).toFixed(2)
                                        : '') +
                                    '</td>'
                                HtmlGenerate += '<tr>'
                            }

                            SummaryData.push({
                                ProductId: valid.ProductId,
                                AnnualPremium: Math.round(valid.AnnualPremium),
                                ModalPremium: Number(valid.ModalPremium),
                                Tax: Number(valid.Tax),
                                Total: Math.round(
                                    Number(valid.ModalPremium) +
                                        Number(valid.Tax)
                                ),
                            })
                            $('#riderandbi').append(HtmlGenerate)
                        }

                        for (
                            var ino = 0;
                            ino < valid.WOPProducts.length;
                            ino++
                        ) {
                            var vld = valid.WOPProducts[ino]

                            if (vld.FailedCount > 0) {
                                // If Failed Count greater than 0 then it will shows an error
                                TotalError += vld.FailedCount
                                if ($('#riderSection').is(':visible')) {
                                    $('#divError').insertAfter(
                                        $('#riderSection div:first')
                                    )
                                } else {
                                    $('#divError').insertAfter(
                                        $('#ProdInfoSection div:first')
                                    )
                                }
                                $('#divError').show()
                                document.getElementById('divError').innerHTML =
                                    'Validation Error. Please check the inputs again. <br/>'
                                document.getElementById('divError').innerHTML +=
                                    valid.GeneralError +
                                    (valid.GeneralError == '' ? '' : '<br/>')

                                for (
                                    var i = 0;
                                    i < vld.ErrorMessage.length;
                                    i++
                                ) {
                                    var value = vld.ErrorMessage[i].Value
                                    $('#err_' + valid.ProductId).append(
                                        '<div class="col-lg-12 col-xs-12 m-t-2per red f-12">' +
                                            value +
                                            '</div>'
                                    )
                                }

                                $('#ageId' + valid.ProductId).val('')
                            } else {
                                var RiderName =
                                    $('#ridername' + valid.ProductId).val() +
                                    ' - ' +
                                    ($('#ridername' + vld.ProductId).val() ==
                                    undefined
                                        ? $('#hdProductName').val()
                                        : $('#ridername' + vld.ProductId).val())
                                var HtmlGenerate = ''

                                HtmlGenerate += '<tr>'
                                HtmlGenerate +=
                                    '<td style="width: 35%;">&nbsp;&nbsp;&nbsp;&nbsp;-&nbsp;' +
                                    RiderName +
                                    '</td>'
                                //HtmlGenerate += '<td style="width: 15%;" class="text-right table-value hide-mobile"><span class="fa fa-inr"></span>' + Number(Math.round(vld.AnnualPremium)).toLocaleString('en-IN') + '</td>';
                                HtmlGenerate +=
                                    '<td style="width: 15%;" class="text-right table-value"><span class="fa fa-inr"></span>' +
                                    (
                                        Math.round(vld.ModalPremium * 100) / 100
                                    ).toFixed(2) +
                                    '</td>'
                                HtmlGenerate +=
                                    '<td style="width: 15%;" class="text-right table-value hide-mobile"><span class="fa fa-inr"></span>' +
                                    (Math.round(vld.Tax * 100) / 100).toFixed(
                                        2
                                    ) +
                                    '</td>'
                                HtmlGenerate +=
                                    '<td style="width: 20%;" class="text-right table-value"><span class="fa fa-inr"></span>' +
                                    (
                                        Math.round(
                                            (vld.ModalPremium + vld.Tax) * 100
                                        ) / 100
                                    ).toFixed(2) +
                                    '</td>'
                                HtmlGenerate += '<tr>'

                                SummaryData.push({
                                    ProductId: vld.ProductId,
                                    AnnualPremium: Math.round(
                                        vld.AnnualPremium
                                    ),
                                    ModalPremium: Number(vld.ModalPremium),
                                    Tax: Number(vld.Tax),
                                    Total: Math.round(
                                        Number(vld.ModalPremium) +
                                            Number(vld.Tax)
                                    ),
                                })
                                $('#riderandbi').append(HtmlGenerate)
                            }
                        }
                    }
                }
                //if (isbigenerate == 0 && TotalError == 0) {
                //    $('#divSummary').css("display", "block");
                //    $('#showSummery').removeClass('hide');
                //    hideLoader();
                //    $("#btnvalidate").hide();
                //}
                if (isbigenerate == 0 && TotalError == 0) {
                    // If isbigenerate == 1 And TotalError == 0 is true, then execute BI PDF
                    $('#divSummary').css('display', 'block')
                    $('#showSummery').removeClass('hide')
                    $('#btnvalidate').hide()
                    $(
                        '#basicInfoSec, #ProdInfoSection, #riderSection,  #inputSection'
                    ).addClass('hide')
                    $('#benefitSection, #benefitDiv').removeClass('hide')
                    AddToolTip()
                    GenerateBIPDF()
                } else {
                    $(
                        '#leftArrowProdInfo, #benefitSection, #benefitDiv'
                    ).addClass('hide')
                    if ($('#ProdInfoSection').is(':visible')) {
                        $('#leftArrowProdInfo').removeClass('hide')
                    }
                }
                $('[data-toggle="tooltip"]').tooltip() // Bootstrap Tooltip
                if (TotalError != 0) {
                    hideLoader()
                }
            },
            failure: function (response) {
                alert('Error Loading Data')
            },
        })
    } else {
        hideLoader()
    }
}

var productInpData, inpkeydata, inpvaldata
var arrdata = {}
function PushProductInputData() {
    //BIParams["QuotationId"] = $("#HdnQuotationNo").val();
    //productInpData = BIParams;
    productInpData = GetProductInpParams()
    $.ajax({
        type: 'POST',
        url: 'HomePage.aspx/AddProductInputData',
        data: "{Param:'" + JSON.stringify(productInpData) + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            inpdata = data.d['ProdKeyData']
            inpvaldata = data.d['ProdValueData']
            for (var a = 0; a < inpdata.length; a++) {
                /*arrdata.push({ inpdata[a]: inpvaldata[a] })*/
                arrdata[inpdata[a]] = inpvaldata[a]
            }
            temp = solnname
            if (temp == undefined) {
            } else {
                dataLayer.push({
                    event: 'PNB-benefitIllustrator-ridersInformation-proceed',
                    SolutionSelected: solnname.SolutionName,
                    planType: planType,
                    planName: $('#drdSelectPlan option:selected').text(),
                    assuredGender: $('input[name="chkGender"]:checked')
                        .next()
                        .find('span:eq(1)')
                        .text(),
                    assuredAge: $('#lblLI_ENTRY_AGE')
                        .text()
                        .replace('years', '')
                        .trim(),
                    proposerGender: propGender,
                    proposerAge: propAge,
                    productInputs: arrdata,
                    category: 'PNB Benefit Illustrator',
                    action: 'Proceed to Riders',
                    label: 'Product Information',
                })
            }
        },
        failure: function (response) {
            /*alert("Error Generating BI");*/
        },
    })
}

// Generate Bi PDF
var BidataVal, BIParams
function GenerateBIPDF() {
    showLoader()
    BIParams = GetBIParams() // Get BI Parameter
    $.ajax({
        type: 'POST',
        url: 'HomePage.aspx/GenerateBIPDF',
        data: "{Param:'" + JSON.stringify(BIParams) + "'}",
        contentType: 'application/json; charset=utf-8',
        datatype: 'json',
        async: 'true',
        success: function (data) {
            $('#propDetailsId').empty()
            $('#otherDetailsId').empty()
            if (data.d == 'Quotation count generated exceeded for the day') {
                $('#divErrorCaptcha').removeClass('hide')
                document.getElementById('divErrorCaptcha').innerHTML = ''
                document.getElementById('divErrorCaptcha').innerHTML = data.d
                $('#leftArrowModeInfo > span').trigger('click')
                /*$("#benefitDiv").hide();*/
                $('#leftArrowProdInfo, #benefitSection, #benefitDiv').addClass(
                    'hide'
                )
                if ($('#ProdInfoSection').is(':visible')) {
                    $('#leftArrowProdInfo').removeClass('hide')
                    $('#inputSection').removeClass('hide')
                }
                $('[data-toggle="tooltip"]').tooltip()
                hideLoader()
            } else {
                $('#divErrorCaptcha').addClass('hide')
                if (data.d.ValidationStatus != null) {
                    var valid = data.d.ValidationStatus
                    if ($('#riderSection').is(':visible')) {
                        $('#divError').insertAfter($('#riderSection div:first'))
                    } else {
                        $('#divError').insertAfter(
                            $('#ProdInfoSection div:first')
                        )
                    }
                    $('#divError').show()
                    /*document.getElementById("divError").innerHTML = "Validation Error. Please check inputs again.<br/>";*/
                    document.getElementById('divError').innerHTML +=
                        valid.GeneralError
                    $('#leftArrowModeInfo > span').trigger('click')
                    $('#benefitDiv').hide()
                    $('[data-toggle="tooltip"]').tooltip()
                    hideLoader()
                } else {
                    BidataVal = JSON.parse(data.d.BIJson)
                    if (data.d.QuotationNum !== '' && data.d.bytes !== '') {
                        $('#hdnbiNumber').val(data.d.biNumber)
                        $('#HdnQuotationNo').val(data.d.QuotationNum)
                        $('#QuotationId').html(data.d.QuotationNum)
                        BIPDF = data.d.bytes
                        BIURL = data.d.url
                        LIName = BIParams.LI_NAME.split('|')[0]
                        prodname = $('#hdProductName').val()
                        SetShareOnWhatsApp()
                        SetShareOnEmail()
                        var liSmoke
                        $('#divErrorPersonalDetails,#divErrorProdInfo').html('')
                        $('#prodDataId, #productDataId').empty()
                        var Assureddetails = ''
                        var Propdetails = ''
                        var NRIDetails = ''
                        $('#benefitDiv').show()
                        Assureddetails +=
                            '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Full Name</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3" style="word-break: break-word;padding-right: 25px;">' +
                            BIParams.LI_NAME.split('|')[0] +
                            '</p>\
                                        </div>\
                                       </div>'
                        Assureddetails +=
                            '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Age</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                            BIParams.LI_ENTRY_AGE +
                            ' Years</p>\
                                        </div>\
                                       </div>'
                        Assureddetails +=
                            '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Gender</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                            BIParams.DISPLAY_LI_GENDER +
                            '</p>\
                                        </div>\
                                       </div>'
                        if (BIParams.SAMEPROPOSER) {
                            Propdetails +=
                                '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Same as above</p>\
                                        </div>'
                        } else {
                            Propdetails +=
                                '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Name</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3" style="word-break: break-word;padding-right: 25px;">' +
                                BIParams.PROPOSER_NAME +
                                '</p>\
                                        </div>\
                                       </div>'
                            Propdetails +=
                                '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Age</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                                BIParams.PROPOSER_AGE +
                                ' Years</p>\
                                        </div>\
                                       </div>'
                            Propdetails +=
                                '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">Gender</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                                BIParams.DISPLAY_PROPOSER_GENDER +
                                '</p>\
                                        </div>\
                                       </div>'
                        }
                        NRIDetails +=
                            '<div class="col-12 col-md-4 p-0 pb-2">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">NRI GST WAIVER</p>\
                                        </div>\
                                       <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                            (BIParams.NRI_GST_WAIVER == '1' ? 'Yes' : 'No') +
                            '</p>\
                                        </div>\
                                       </div>'
                        $('#prodDataId').append(Assureddetails)
                        $('#propDetailsId').append(Propdetails)
                        $('#otherDetailsId').append(NRIDetails)
                        $(prodData).each(function (i, dataFirst) {
                            var proddetails =
                                '<div class="col-12 col-md-4 ps-0 mb-3">\
                                        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12  m-t-0-5 p-0">\
                                            <p class="fl_14 NotoSans-Regular textClr_4">' +
                                dataFirst.Label +
                                '</p>\
                                        </div>'
                            //var result2 = BIParams;
                            var result2 = []
                            for (const property in BIParams) {
                                result2.push({
                                    key: property,
                                    value: BIParams[property],
                                })
                            }
                            let result = result2.filter((o1) =>
                                prodData.some(
                                    (o2) =>
                                        o2.Keyword.includes('@') &&
                                        o1.key.toUpperCase() ===
                                            o2.Keyword.split(
                                                '@'
                                            )[1].toUpperCase()
                                )
                            )
                            var keyresult = result2.filter(function (o1) {
                                if (o1.key.indexOf('DISPLAY_') > -1) {
                                    return prodData.some(function (o2) {
                                        if (o2.Keyword.indexOf('@') > -1) {
                                            return (
                                                o1.key
                                                    .split('DISPLAY_')[1]
                                                    .toUpperCase() ===
                                                o2.Keyword.split(
                                                    '@'
                                                )[1].toUpperCase()
                                            ) // return the ones with equal id
                                        }
                                    })
                                }
                            })
                            if (keyresult.length != 0) {
                                keyresult[0].key =
                                    keyresult[0].key.split('DISPLAY_')[1]
                            }

                            //let keyresult = result2.filter(o1 => prodData.some((o2 => o2.Keyword.includes("@") && o1.key.split('DISPLAY_')[1].toUpperCase() === o2.Keyword.split('@')[1].toUpperCase())));
                            let resultFil = result2.filter((o1) =>
                                prodData.some(
                                    (o2) =>
                                        o2.Keyword.includes('[') &&
                                        o1.key.toUpperCase() ===
                                            o2.Keyword.split('[')[1]
                                                .split(']')[0]
                                                .toUpperCase()
                                )
                            )
                            var prodResult = result.concat(resultFil, keyresult)
                            var proddetailsVal = '-'
                            $(prodResult).each(function (j, dataSecond) {
                                if (dataFirst.Keyword.includes('@')) {
                                    if (
                                        dataFirst.Keyword.split(
                                            '@'
                                        )[1].toUpperCase() ==
                                        dataSecond.key.toUpperCase()
                                    ) {
                                        proddetailsVal = dataSecond.value
                                    }
                                } else if (dataFirst.Keyword.includes('[')) {
                                    var dataTable = []
                                    if (Object.keys(BidataVal).length > 1) {
                                        dataFirst.BIRow.toUpperCase() == 'FIRST'
                                            ? (dataTable = BidataVal['8%'][0])
                                            : (dataTable =
                                                  BidataVal['8%'][
                                                      BidataVal['8%'].length - 1
                                                  ])
                                    } else {
                                        dataFirst.BIRow.toUpperCase() == 'FIRST'
                                            ? (dataTable = BidataVal.Table[0])
                                            : (dataTable =
                                                  BidataVal.Table[
                                                      BidataVal.Table.length - 1
                                                  ])
                                    }

                                    proddetailsVal =
                                        dataTable[
                                            dataFirst.Keyword.split(
                                                '['
                                            )[1].split(']')[0]
                                        ]
                                    if (
                                        proddetailsVal == undefined ||
                                        proddetailsVal == ''
                                    ) {
                                        proddetailsVal = '-'
                                    }

                                    //var JSONParam = $.grep(result2, function (e) {
                                    //    return e.key != dataFirst.Keyword.split('[')[1].split(']')[0].toUpperCase();
                                    //});
                                    //if (dataFirst.Keyword.split('[')[1].split(']')[0].toUpperCase() == dataSecond.key.toUpperCase()) {
                                    //    proddetailsVal = dataSecond.value;
                                    //    if (proddetailsVal == '') {
                                    //        proddetailsVal='-'
                                    //    }
                                    //}
                                }
                            })
                            if (dataFirst.Label == 'Product Name') {
                                proddetailsVal = $('#hdProductName').val()
                            }
                            if (!isNaN(proddetailsVal)) {
                                proddetailsVal =
                                    Math.round(proddetailsVal).toLocaleString(
                                        'en-IN'
                                    )
                            }
                            proddetails +=
                                '<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 p-0">\
                                            <p class="fl_16 NotoSans-Regular bold textClr_3">' +
                                proddetailsVal +
                                '</p>\
                                        </div>\
                                       </div>'

                            $('#productDataId').append(proddetails)
                        })

                        //var result = resultdata.filter(o1 => benefitData.some(o2 => o1.o2.Keyword.toUpperCase() === o2.Keyword.toUpperCase()));
                        $(
                            '#benefitSumIdRight,#benefitSumIdLeft,#benefitSumIdMiddle'
                        ).empty()
                        $('#benefitSumIdLeft').append(
                            '<img class="col-5 moneyImg" src="../images/NewDesignImages/Icon-Money-Bag.png" /><div class="col-7" id="benefitIdLeft"></div>'
                        )
                        $(benefitData).each(function (k, dataThird) {
                            var resultdata
                            if (Object.keys(BidataVal).length > 1) {
                                dataThird.BIRow.toUpperCase() == 'FIRST'
                                    ? (resultdata = BidataVal['8%'][0])
                                    : (resultdata =
                                          BidataVal['8%'][
                                              BidataVal['8%'].length - 1
                                          ])
                            } else {
                                dataThird.BIRow.toUpperCase() == 'FIRST'
                                    ? (resultdata = BidataVal.Table[0])
                                    : (resultdata =
                                          BidataVal.Table[
                                              BidataVal.Table.length - 1
                                          ])
                            }
                            if (dataThird.Alignment == 'M') {
                                $('#benefitSumIdMiddle').append(
                                    '<img class="col-3 col-md-2 moneyImg" src="../images/NewDesignImages/Icon-Money-Bag.png" /><div class="col-md-4" id="benefitIdMiddle"></div>'
                                )
                                var BenefitMiddle =
                                    '<div class="col-12 pb-3 ps-3" style="text-align: initial;">\
                                                <p class="fl_20 NotoSans-Regular bold">₹' +
                                    Math.round(
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        )
                                    ).toLocaleString('en-IN') +
                                    '</p>\
                                                <p class="fl_12bs NotoSans-Regular">' +
                                    dataThird.Label +
                                    '</p>\
                                            </div>'
                                $('#benefitIdMiddle').append(BenefitMiddle)
                                $('#benefitSumIdLeft').hide()
                            }
                            if (dataThird.Alignment == 'LB') {
                                var LBVal = 0
                                var imgCss =
                                    $.trim(dataThird.ImagePath) !== ''
                                        ? 'width:80px;'
                                        : ''
                                if (
                                    dataThird.Keyword.split('[')[1].split(
                                        ']'
                                    )[0] in resultdata
                                ) {
                                    LBVal =
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        ) != '' ||
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        ) != null
                                            ? Number(
                                                  resultdata[
                                                      dataThird.Keyword.split(
                                                          '['
                                                      )[1].split(']')[0]
                                                  ]
                                              )
                                            : '-'
                                }
                                dataThird.DisplayType == 'NUMBER'
                                    ? (rupeeSign = '')
                                    : (rupeeSign = '₹')

                                var Benefitleft =
                                    '<div class="col-12 pb-3">\
                                                <p class="fl_20 NotoSans-Regular bold">' +
                                    rupeeSign +
                                    ' ' +
                                    Math.round(LBVal).toLocaleString('en-IN') +
                                    '</p>\
                                                <p class="fl_12bs NotoSans-Regular">' +
                                    dataThird.Label +
                                    '</p>\
                                            </div>'
                                $('#benefitIdLeft').append(Benefitleft)
                                $('#benefitSumIdLeft').show()
                            }

                            if (dataThird.Alignment == 'L') {
                                var LBVal = 0
                                var imgCss =
                                    $.trim(dataThird.ImagePath) !== ''
                                        ? 'width:80px;'
                                        : ''
                                if (
                                    dataThird.Keyword.split('[')[1].split(
                                        ']'
                                    )[0] in resultdata
                                ) {
                                    LBVal =
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        ) != '' ||
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        ) != null
                                            ? Number(
                                                  resultdata[
                                                      dataThird.Keyword.split(
                                                          '['
                                                      )[1].split(']')[0]
                                                  ]
                                              )
                                            : '-'
                                }
                                dataThird.DisplayType == 'NUMBER'
                                    ? (rupeeSign = '')
                                    : (rupeeSign = '₹')
                                var Benefitleft =
                                    '<div class="col-12 pb-3">\
                                                <p class="fl_12bs NotoSans-Regular bold">' +
                                    rupeeSign +
                                    ' ' +
                                    Math.round(LBVal).toLocaleString('en-IN') +
                                    '</p>\
                                                <p class="fl_12bs NotoSans-Regular">' +
                                    dataThird.Label +
                                    '</p>\
                                            </div>'
                                $('#benefitIdLeft').append(Benefitleft)
                                $('#benefitSumIdLeft').show()
                            }

                            if (dataThird.Alignment == 'R') {
                                var BenefitRight =
                                    '<div class="col-12 col-md-12 ps-4 pb-3 text-xs-center text-right">\
                                                <p class="fl_12bs NotoSans-Regular">' +
                                    dataThird.Label +
                                    '</p>\
                                                <p class="fl_12bs NotoSans-Regular bold">₹' +
                                    Math.round(
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        )
                                    ).toLocaleString('en-IN') +
                                    ' p.a</p>\
                                            </div>'
                                $('#benefitSumIdRight').append(BenefitRight)
                            }

                            if (dataThird.Alignment == 'RB') {
                                var BenefitRight =
                                    '<div class="col-12 col-md-12 ps-4 pb-3 text-xs-center text-right">\
                                                <p class="fl_20 NotoSans-Regular">' +
                                    dataThird.Label +
                                    '</p>\
                                                <p class="fl_12bs NotoSans-Regular bold">₹' +
                                    Math.round(
                                        Number(
                                            resultdata[
                                                dataThird.Keyword.split(
                                                    '['
                                                )[1].split(']')[0]
                                            ]
                                        )
                                    ).toLocaleString('en-IN') +
                                    ' p.a</p>\
                                            </div>'
                                $('#benefitSumIdRight').append(BenefitRight)
                            }
                        })

                        //$('#benefitSumId').append()

                        //$("#btnDownloadPDF").removeClass('hide');
                        //$('#btnDownloadPDF').trigger('click');
                    }
                    hideLoader()
                    var htmlContent = data.d.htmlstring
                    if (typeof htmlContent === 'undefined') {
                        htmlContent = data.d
                    }
                    $('#RenderHtmlOutput').html('')
                    //$("#RenderHtmlOutput").html(htmlContent);

                    if (
                        htmlContent == '' ||
                        htmlContent.indexOf('Error generating BI') > -1
                    ) {
                        $('#RenderHtmlOutput').html(htmlContent)
                        $('#btnDownloadPDF').addClass('hide')
                        $('#btnredirect').addClass('hide')
                    }

                    if ($('#RenderHtmlOutput').children().length > 0) {
                        $('#pdfPart').css('display', 'block')
                    }

                    if (
                        $('#hdProductid').val() == 12025 ||
                        $('#hdProductid').val() == 12044 ||
                        $('#hdProductid').val() == 12047 ||
                        $('#hdProductid').val() == 14006
                    ) {
                        PushProductInputData()
                    } else {
                        PushProductInputData()
                    }
                }
            }
        },
        failure: function (response) {
            alert('Error Generating BI')
        },
    })
    return
}

// Get BI Param Saved Parameter in BIPARAM Array
function GetBIParams() {
    var Salutation = '-1'
    var Name = $('#txtLifeAssuredFirstName').val() + '|' + ''
    var ProdId = $('#hdProductid').val()
    var PT =
        $('#txtPT').css('display') == 'none'
            ? $('#ddlPT').css('display') == 'none'
                ? 0
                : $('#ddlPT').val()
            : $('#txtPT').val()
    var PPT =
        $('#txtPPT').css('display') == 'none'
            ? $('#ddlPPT').css('display') == 'none'
                ? 0
                : $('#ddlPPT').val()
            : $('#txtPPT').val()
    var PTDisplay =
        $('#txtPT').css('display') == 'none'
            ? $('#ddlPT').css('display') == 'none'
                ? 'NA'
                : $('#ddlPT :selected').text()
            : $('#txtPT').val()
    var PPTDisplay =
        $('#txtPPT').css('display') == 'none'
            ? $('#ddlPPT').css('display') == 'none'
                ? 'NA'
                : $('#ddlPPT :selected').text()
            : $('#txtPPT').val()
    var AgeId = document.getElementById('ageId').value
    var SameProposer = $('#ProposerSection').hasClass('hide')
    var Mode = $('#dynInput_Mode .activeModeBtn').val()
    var Age = calculateAge($('#txtAge').val())
    var ProposerAge = SameProposer
        ? Age
        : calculateAge($('#txtProposerDOB').val())
    var Gender = $('input[name="chkGender"]:checked').val() //$('#ddlLI_GENDER').val();
    var NRIResident = $(
        "input[type='radio'][name='yesNotoggleNRI']:checked"
    ).val()
    var NRIAccount = $(
        "input[type='radio'][name='chkNRIAccountOther']:checked"
    ).val()
    var NRIAddress = $(
        "input[type='radio'][name='chkNRIAddressOther']:checked"
    ).val()
    var ProposerGender = SameProposer
        ? Gender
        : $('input[name="chkGenderProposer"]:checked').val()
    var ProposerSalutation = SameProposer ? Salutation : '-1'
    /*var response = grecaptcha.getResponse(captchaWidgetId);*/

    var language = $('#language').val()
    var ProposarState = '0'
    var PersonState = '0'
    var GSTIN = ''
    var gstinNumberVal = ''

    var agentId = ''
    var mobileNo = ''
    //var emailId = '';
    var pincode = ''

    var ProposerState = '0'
    var PersonState = '0'

    var options = CombineOptions()
    var OptionId = options[0]
    var OptionValues = options[1]
    var SA = ValidateBIData[0].SA
    var MP = ValidateBIData[0].ModalPremium
    var AP = ValidateBIData[0].AnnualPremium
    var MI = ValidateBIData[0].MonthlyIncome
    var SAMF = ValidateBIData[0].SAMF

    var ModeDisc = $('#ModeDisc').val()
    var ModeFreq = $('#ModeFreq').val()

    if (NRIResident == 'Yes' && NRIAddress == 'Yes' && NRIAccount == 'Yes') {
        NRI_GST_WAIVER = '1'
    } else {
        NRI_GST_WAIVER = '0'
    }

    var BIParams = {}

    BIParams['LI_SALUTATION'] = Salutation
    BIParams['LI_NAME'] = Name
    BIParams['LI_ENTRY_AGE'] = Age
    BIParams['LI_DOB'] = moment($('#txtAge').val(), 'DD-MM-YYYY').format(
        'DD MMM YYYY'
    )
    BIParams['LI_GENDER'] = Gender
    BIParams['PROPOSER_AGE'] = ProposerAge
    BIParams['PROPOSER_GENDER'] = ProposerGender
    BIParams['PROPOSER_SALUTATION'] = ProposerSalutation
    BIParams['PROPOSER_DOB'] = SameProposer
        ? moment($('#txtAge').val(), 'DD-MM-YYYY').format('DD MMM YYYY')
        : moment($('#txtProposerDOB').val(), 'DD-MM-YYYY').format('DD MMM YYYY')
    BIParams['PROPOSER_NAME'] = SameProposer
        ? Name
        : $('#txtProposerfullName').val()
    BIParams['SAMEPROPOSER'] = SameProposer
    BIParams['KFD'] = language
    BIParams['LI_STATE'] = ProposarState
    BIParams['COMPANY_STATE'] = PersonState
    BIParams['GSTIN'] = GSTIN
    BIParams['GSTIN_Number'] = gstinNumberVal
    /*BIParams["CaptchaResponse"] = response;*/

    BIParams['AGENT_ID'] = agentId
    BIParams['LI_MOBILENO'] = mobileNo
    // BIParams["LI_EMAILID"] = emailId;
    BIParams['Pincode'] = pincode

    BIParams['DISPLAY_LI_GENDER'] = $('input[name="chkGender"]:checked')
        .next()
        .find('span:eq(1)')
        .text() // $('#ddlLI_GENDER :selected').text();
    BIParams['DISPLAY_PROPOSER_GENDER'] = SameProposer
        ? $('input[name="chkGender"]:checked').next().find('span:eq(1)').text()
        : $('input[name="chkGenderProposer"]:checked')
              .next()
              .find('span:eq(1)')
              .text()

    BIParams['DISPLAY_LI_SALUTATION'] = -1
    BIParams['DISPLAY_PROPOSER_SALUTATION'] = SameProposer ? Salutation : '-1'

    BIParams['NRI_GST_WAIVER'] = NRI_GST_WAIVER

    //BIParams["LI_EMAIL"] = ''//$("#txtEmailID").val();
    BIParams['LI_MOBILE'] = '' //$("#txtPhoneNo").val();
    //BIParams["LI_STATE"] = $("#ddlState").val();
    BIParams['LI_CITY'] = '' //$("#ddlCity").val() == null ? "" : $("#ddlCity").val();

    BIParams['PR_ID'] = ProdId
    BIParams['PR_NAME'] = 'PNB MetLife Mera Term Plan Plus' //$('#hdProductName').val();
    BIParams['PR_PT'] = PT
    BIParams['PR_PPT'] = PPT
    BIParams['DISPLAY_PR_PT'] = PTDisplay
    BIParams['DISPLAY_PR_PPT'] = PPTDisplay
    BIParams['INPUT_MODE'] = Mode
    BIParams['DISPLAY_INPUT_MODE'] = $('#dynInput_Mode .activeModeBtn').text()
    BIParams['OPTIONS'] = OptionId
    BIParams['OPTIONVALUES'] = OptionValues
    BIParams['PR_SA'] = SA
    BIParams['DISPLAY_PR_SA'] = SA //new added
    BIParams['PR_MODALPREM'] = MP
    BIParams['PR_ANNPREM'] = AP
    BIParams['PR_MI'] = MI
    BIParams['PR_SAMF'] = SAMF
    BIParams['MODE_DISC'] = ModeDisc
    BIParams['MODE_FREQ'] = ModeFreq
    //BIParams["GENFROM"] = $('#GoToDiv').children().length > 0 ? "INSTAB" : " ";
    BIParams['GENFROM'] = $('#hdnGenFrom').val()
    BIParams['ENQUIRYID'] = $('#hdnEnquiryID').val()
    BIParams['JOURNEYID'] = $('#hdnJOURNEYID').val()
    BIParams['MODE_FREQ'] = ModeFreq
    BIParams['BROWSERDETAILS'] = $('#hdnBrowserDetails').val()
    BIParams['CLIENTIP'] = $('#hdnClientIP').val()
    BIParams['FreezeDate'] = $('#hdnFreezeDate').val()

    var i = 0
    while (true) {
        var ddlopt = $('#ddlOpt' + i)
        if (typeof $('#ddlOpt' + i).val() === 'undefined') {
            break
        }

        if (
            !(typeof $('#txtOption' + i).val() === 'undefined') &&
            $('#txtOption' + i).val() != undefined &&
            $('#txtOption' + i).hasClass('DOB') &&
            !$('#txtOption1').is(':disabled')
        ) {
            /*BIParams["DISPLAY_OPTION_VALUE_" + Number(i + 1)] = $("#txtOption" + i).val();*/
            BIParams['DISPLAY_OPTION_VALUE_' + Number(i + 1)] = moment(
                $('#txtOption' + i).val(),
                'DD-MM-YYYY'
            ).format('DD MMM YYYY')
        }
        //else if ($("#txtOption" + i).val() != "" ) {
        //    BIParams["DISPLAY_OPTION_VALUE_" + Number(i + 1)] = $("#txtOption" + i).val();
        //}
        else BIParams['DISPLAY_OPTION_VALUE_' + Number(i + 1)] = ''

        if (!$('#ddlOpt' + i + ' option:selected').index() > 0) {
            i++
            continue
        }
        BIParams['DISPLAY_PR_OPTION_' + Number(i + 1)] = $(
            '#ddlOpt' + i + ' :selected'
        ).text()
        i++
    }

    // Stored Product Dynamic Control Div Input Field Value in BIPARAM
    $('#dynamiccontrol')
        .find('input')
        .each(function () {
            var radioid = this.id.substring(3)
            if ($(this).hasClass('dynDate')) {
                var id = this.id.substring(3)
                var val = $(this).val()
                /*arrParam.push({ key: '@' + id, value: val });*/
                BIParams['' + id] = moment(val, 'DD-MM-YYYY').format(
                    'DD MMM YYYY'
                )
            } else if ($(this).hasClass('dynDOB')) {
                var id = this.id.substring(3)
                var val = $('#lbl' + this.id).html()
                BIParams['' + id] = val
            } else if ($(this).hasClass('dynRadio_' + radioid)) {
                var id = this.id.substring(3)
                var val = $(
                    "input[type='radio'][name='" + id + "']:checked"
                ).val()
                var txt = $("input[type='radio'][name='" + id + "']:checked")
                    .parent()
                    .find('.txtCntr')
                    .text()
                BIParams['' + id] = val
                BIParams['DISPLAY_' + id] = txt
            } else if ($(this).is(':checkbox')) {
                var id = this.id.substring(3)
                var val = $(this).is(':checked') ? 1 : 0
                BIParams['' + id] = val
            } else {
                var id = this.id.substring(3)
                var val = $(this).val()
                BIParams['' + id] = val
            }
        })

    // Stored Product Dynamic Control Div Select Field Value in BIPARAM
    $('#dynamiccontrol')
        .find('select')
        .each(function () {
            var id = this.id.substring(3)
            var val = $(this).val()
            var txt = $('option:selected', this).text()
            BIParams['' + id] = val
            BIParams['DISPLAY_' + id] = txt
        })

    // Stored Product Reverse Input Field Value in BIPARAM
    $('#dynRenderField')
        .find('input')
        .each(function () {
            if ($(this).hasClass('dynDOB')) {
                var id = this.id.substring(3)
                var val = $('#lbl' + this.id).html()
                BIParams['' + id] = val
            } else if ($(this).is(':checkbox')) {
                var id = this.id.substring(3)
                var val = $(this).is(':checked') ? 1 : 0
                BIParams['' + id] = val
            } else {
                var id = this.id.substring(3)
                var val = $(this).val()
                BIParams['' + id] = val
            }
        })

    // Stored Product Reverse Select Field Value in BIPARAM
    $('#dynRenderField')
        .find('select')
        .each(function () {
            var id = this.id.substring(3)
            var val = $(this).val()
            var txt = $('option:selected', this).text()
            BIParams['' + id] = val
            BIParams['DISPLAY_' + id] = txt
        })

    if (!$('#ddlPR_EMRID').is(':hidden')) {
        var id = 'PR_EMRID'
        var val = $($('#ddlPR_EMRID')).val()
        var txt = $('#ddlPR_EMRID :selected').text()
        BIParams['' + id] = val
        BIParams['DISPLAY_' + id] = txt
    }

    if (!$('#ddlPR_FLATEXTRAID').is(':hidden')) {
        var id = 'PR_FLATEXTRAID'
        var val = $($('#ddlPR_FLATEXTRAID')).val()
        var txt = $('#ddlPR_FLATEXTRAID :selected').text()
        BIParams['' + id] = val
        BIParams['DISPLAY_' + id] = txt
    }
    var fundstval = $('#ddlFundStrategy option:selected').val()
    if (fundstval == '4') {
        for (var i = 0; i < modalMainArray.length; i++) {
            BIParams[
                'Trf_' +
                    '_' +
                    modalMainArray[i].category +
                    '_' +
                    modalMainArray[i].key +
                    '_id'
            ] = modalMainArray[i].key
            BIParams[
                'Trf_' +
                    '_' +
                    modalMainArray[i].category +
                    '_' +
                    modalMainArray[i].key +
                    '_value'
            ] = modalMainArray[i].value
        }
    }
    var fj = 1
    var fundPerProd = ''
    // Stored Product Fund Div Input number Field Value in BIPARAM
    $('#fundDiv .FundValueDropDwn').each(function () {
        fundPerProd = $(this).val() | 0
        var fundname = $(this).attr('datafundname')
        var fundid = $(this).attr('datafundid')

        if (fundid != '') {
            BIParams['FundId' + fj] = fundid
            if (($(this).parents('div').css('display') == 'none') != true) {
                BIParams['FundPer' + fj] = fundPerProd
            } else {
                BIParams['FundPer' + fj] = '0'
            }

            BIParams['FundName' + fj] = fundname

            fj++
        }
    })

    if (
        Masters[0].FundStrategy.length > 0 &&
        $.trim($('#ddlFundStrategy').val()) !== ''
    ) {
        BIParams['FUNDSTRATEGYID'] = $('#ddlFundStrategy').val()
        BIParams['DISPLAY_FUNDSTRATEGYID'] = $(
            '#ddlFundStrategy option:selected'
        ).text()
    }

    var PWPer8 = []
    var PWPer4 = []

    for (var i = 6; i <= PT; i++) {
        PWPer4.push($('#Amt4' + i).val())
        PWPer8.push($('#Amt8' + i).val())
    }

    BIParams['PW8Value'] = PWPer8.toString()
    BIParams['PW4Value'] = PWPer4.toString()
    var PWYear = []
    var PWPer = []

    for (var sr = 1; sr < 10; sr = sr + 2) {
        var sel1 = 'sel' + sr
        var sel2 = 'sel' + (sr + 1)
        var per1 = 'Per' + (sr + 1) / 2

        if ($('#' + sel1).val() != '0') {
            for (
                var i = Number($('#' + sel1).val());
                i <= Number($('#' + sel2).val());
                i++
            ) {
                if (i == 0) continue

                PWYear.push(i)
                PWPer.push($('#' + per1).val())
            }
        }
    }

    BIParams['PWYear'] = PWYear.toString()
    BIParams['PWPercentage'] = PWPer.toString()

    var data = Masters[0].DynamicKeywordList
    var json1 = data.Keywords
    for (var i = 0; i < json1.length; ++i) {
        var KeywordName = json1[i].KeywordName.replace('@', '')
        var OnlyForUnder = json1[i].OnlyForUnderwriter
        var DefaultValue = json1[i].DefaultValue

        if (OnlyForUnder) {
            if (ParentProductID == 12023) {
                if (KeywordName.toUpperCase() == 'PRIMARY_UW') {
                    DefaultValue = $('#dynPRIMARY_UW').is(':hidden')
                        ? '2'
                        : $('#dynPRIMARY_UW').val()
                } else if (KeywordName.toUpperCase() == 'SPOUSE_UW') {
                    DefaultValue = $('#dynSPOUSE_UW').is(':hidden')
                        ? '2'
                        : $('#dynSPOUSE_UW').val()
                }
            }

            BIParams[KeywordName] = DefaultValue
        }
    }

    BIParams['AGEMASTERID'] = AgeId

    // Stored Product Rider Field Value in BIPARAM
    var i = 0
    var j = 0
    while (true) {
        var RiderId = $('#rdSeq' + i).val()
        if (typeof RiderId === 'undefined') {
            break
        }

        var SA = $('#rSA' + RiderId).val()
        var chkWOP = $('#chkWOP' + RiderId).is(':checked')

        if (chkWOP) {
            BIParams['RD_ID_' + RiderId] = RiderId
            BIParams['RD_SA_' + RiderId] = 0
            if ($('#RDPT_' + RiderId + '').is(':visible')) {
                BIParams['RD_PT_' + RiderId] = $('#RDPT_' + RiderId + '').val()
            }
            if ($('#RDPPT_' + RiderId + '').is(':visible')) {
                BIParams['RD_PPT_' + RiderId] = $(
                    '#RDPPT_' + RiderId + ''
                ).val()
            }

            var wopProductData = ValidateBIData.filter(function (e) {
                return e.ProductId == RiderId
            })[0].WOPProducts

            if (wopProductData.length != 0) {
                for (var k = 0; k < wopProductData.length; k++) {
                    BIParams[
                        'RD_NAME_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = $('#ridername' + RiderId).val()
                    BIParams[
                        'RD_ID_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].ProductId
                    BIParams[
                        'RD_SA_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].SA
                    BIParams[
                        'RD_MODAL_PREM_' +
                            RiderId +
                            '_' +
                            wopProductData[k].ProductId
                    ] = wopProductData[k].ModalPremium
                    BIParams[
                        'RD_PT_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].PT
                    BIParams[
                        'RD_PPT_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].PPT
                    BIParams[
                        'RD_TAX_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].Tax
                    BIParams[
                        'RD_TAX2_' + RiderId + '_' + wopProductData[k].ProductId
                    ] = wopProductData[k].Tax_2
                    BIParams[
                        'RD_ANN_PREM_' +
                            RiderId +
                            '_' +
                            wopProductData[k].ProductId
                    ] = wopProductData[k].AnnualPremium
                }
            }
        } else if (SA == '') {
            i++
            continue
        }

        BIParams['RD_NAME_' + RiderId] = $('#ridername' + RiderId).val()
        BIParams['RD_ID_' + RiderId] = $('#rdrid' + RiderId).val()
        BIParams['RD_SA_' + RiderId] = $('#rSA' + RiderId)
            .val()
            .split(',')
            .join('')
        BIParams['RD_MODAL_PREM_' + RiderId] = $('#rMP' + RiderId).val()
        BIParams['RD_PT_' + RiderId] = $('#rPT' + RiderId).val()
        BIParams['RD_PPT_' + RiderId] = $('#rPPT' + RiderId).val()
        BIParams['RD_TAX_' + RiderId] = $('#rdTax' + RiderId).val()
        BIParams['RD_TAX2_' + RiderId] = $('#rdTax2' + RiderId).val()
        BIParams['RD_ANN_PREM_' + RiderId] = $('#rdAnnPrem' + RiderId).val()

        if ($('#RDPT_' + RiderId + '').is(':visible')) {
            BIParams['RD_PT_' + RiderId] = $('#RDPT_' + RiderId + '').val()
        }
        if ($('#RDPPT_' + RiderId + '').is(':visible')) {
            BIParams['RD_PPT_' + RiderId] = $('#RDPPT_' + RiderId + '').val()
        }

        var dynConInput = $('#dynamiccontrol_' + RiderId).find('input')
        var dynConSel = $('#dynamiccontrol_' + RiderId).find('select')
        if (dynConInput.length != 0) {
            for (var k = 0; k < dynConInput.length; k++) {
                var id = dynConInput[k].id
                /*var val = $(dynConInput[k]).val();*/
                var val =
                    $(dynConInput[k]).val() == ''
                        ? '0'
                        : $(dynConInput[k]).val()
                BIParams[id] = val
            }
        }
        if (dynConSel.length != 0) {
            for (var k = 0; k < dynConSel.length; k++) {
                var id = dynConSel[k].id
                var val = $(dynConSel[k]).val()
                BIParams[id] = val
            }
        }
        var dynOptInput = $('#optionDiv_' + RiderId).find('input')
        var dynOptSel = $('#optionDiv_' + RiderId).find('select')
        if (dynOptInput.length != 0) {
            for (var k = 0; k < dynOptInput.length; k++) {
                var id = $(dynOptInput[k]).attr('data-opt')
                var val = $(dynOptInput[k]).val()
                BIParams[id + '_' + RiderId] = val
            }
        }

        if (dynOptSel.length != 0) {
            for (var k = 0; k < dynOptSel.length; k++) {
                var id = $(dynOptSel[k]).attr('data-opt')
                var val = $(dynOptSel[k]).val()
                BIParams[id] = val
            }
        }

        var dynUnderInput = $('#underwritingcontrol_' + RiderId).find('input')
        var dynUnderSel = $('#underwritingcontrol_' + RiderId).find('select')

        if (dynUnderInput.length != 0) {
            for (var k = 0; k < dynUnderInput.length; k++) {
                var id = dynUnderInput[k].id
                var val =
                    $(dynUnderInput[k]).val() == ''
                        ? '0'
                        : $(dynUnderInput[k]).val()
                BIParams[id] = val
            }
        }

        if (dynUnderSel.length != 0) {
            for (var k = 0; k < dynUnderSel.length; k++) {
                var id = dynUnderSel[k].id
                var val =
                    $(dynUnderSel[k]).val() == ''
                        ? '0'
                        : $(dynUnderSel[k]).val()
                BIParams[id] = val
            }
        }
        i++
        j++
    }
    if (ValidateBIData[0].ReverseCalcInput.toString() != '0') {
        BIParams[dynkeyInputName.replace('@', '')] =
            ValidateBIData[0].ReverseCalcInput.toString()
    }

    for (var i = 1; i <= AgeCount; i++) {
        BIParams['PWFA_' + i] = $('#txtFromAge_' + i).val()
        BIParams['PWTA_' + i] = $('#txtToAge_' + i).val()
        BIParams['PWAmt_' + i] = $('#txtAmount_' + i).val()
    }

    return BIParams
}

function GetProductInpParams() {
    var PT = $('#divPT').find('label').text()
    var PPT = $('#divPPT').find('label').text()
    var PTDisplay =
        $('#txtPT').css('display') == 'none'
            ? $('#ddlPT').css('display') == 'none'
                ? 'NA'
                : $('#ddlPT :selected').text()
            : $('#txtPT').val()
    var PPTDisplay =
        $('#txtPPT').css('display') == 'none'
            ? $('#ddlPPT').css('display') == 'none'
                ? 'NA'
                : $('#ddlPPT :selected').text()
            : $('#txtPPT').val()
    var Mode = $('#dynInput_Mode .activeModeBtn').val()

    var options = CombineOptions()
    var OptionId = options[0]
    var OptionValues = options[1]
    var SA = ValidateBIData[0].SA
    var MP = ValidateBIData[0].ModalPremium
    var AP = ValidateBIData[0].AnnualPremium
    var MI = ValidateBIData[0].MonthlyIncome
    var SAMF = ValidateBIData[0].SAMF

    var ModeDisc = $('#ModeDisc').val()
    var ModeFreq = $('#ModeFreq').val()

    var BIParams = {}

    //BIParams["PR_PT"] = PT;
    //BIParams["PR_PPT"] = PPT;
    BIParams[PT] = PTDisplay
    BIParams[PPT] = PPTDisplay
    //BIParams["INPUT_MODE"] = $('#dynInput_Mode').prev().text();
    //BIParams["DISPLAY_INPUT_MODE"] = $('#dynInput_Mode .activeModeBtn').text();
    BIParams[$('#dynInput_Mode').prev().text()] = $(
        '#dynInput_Mode .activeModeBtn'
    ).text()
    //BIParams["OPTIONS"] = OptionId;
    //BIParams["OPTIONVALUES"] = OptionValues;
    BIParams['PR_SA'] = SA
    BIParams['PR_MODALPREM'] = MP
    BIParams['PR_ANNPREM'] = AP
    BIParams['PR_MI'] = MI
    BIParams['PR_SAMF'] = SAMF
    BIParams['MODE_DISC'] = ModeDisc
    BIParams['MODE_FREQ'] = ModeFreq

    var i = 0
    while (true) {
        var ddlopt = $('#ddlOpt' + i)
        if (typeof $('#ddlOpt' + i).val() === 'undefined') {
            break
        }

        if (
            !(typeof $('#txtOption' + i).val() === 'undefined') &&
            $('#txtOption' + i).val() != undefined &&
            $('#txtOption' + i).hasClass('DOB') &&
            !$('#txtOption1').is(':disabled')
        ) {
            /*BIParams["DISPLAY_OPTION_VALUE_" + Number(i + 1)] = $("#txtOption" + i).val();*/
            BIParams['DISPLAY_OPTION_VALUE_' + Number(i + 1)] = moment(
                $('#txtOption' + i).val(),
                'DD-MM-YYYY'
            ).format('DD MMM YYYY')
        }
        //else if ($("#txtOption" + i).val() != "" ) {
        //    BIParams["DISPLAY_OPTION_VALUE_" + Number(i + 1)] = $("#txtOption" + i).val();
        //}
        else if (
            $('#ddlOpt' + i)
                .prev()
                .text() == 'Annual Income'
        ) {
            BIParams[
                $('#ddlOpt' + i)
                    .prev()
                    .text()
            ] = $('#txtOption' + i).val()
        } else {
            BIParams[
                $('#ddlOpt' + i)
                    .prev()
                    .text()
            ] = $('#ddlOpt' + i + ' :selected').text()
        }
        /*BIParams["DISPLAY_OPTION_VALUE_" + Number(i + 1)] = $("#ddlOpt" + i).prev().text();*/
        /*BIParams[$("#ddlOpt" + i).prev().text()] = $('#ddlOpt' + i + ' :selected').text();*/

        if (!$('#ddlOpt' + i + ' option:selected').index() > 0) {
            i++
            continue
        }
        /*BIParams["DISPLAY_PR_OPTION_" + Number(i + 1)] = $('#ddlOpt' + i + ' :selected').text();*/
        i++
    }

    // Stored Product Dynamic Control Div Input Field Value in BIPARAM
    $('#dynamiccontrol')
        .find('input')
        .each(function () {
            var radioid = this.id.substring(3)
            if ($(this).hasClass('dynDate')) {
                var id = this.id.substring(3)
                var val = $(this).val()
                arrParam.push({ key: '@' + id, value: val })
            } else if ($(this).hasClass('dynDOB')) {
                var id = this.id.substring(3)
                var val = $('#lbl' + this.id).html()
                BIParams['' + id] = val
            } else if ($(this).hasClass('dynRadio_' + radioid)) {
                var id = this.id.substring(3)
                var val = $(
                    "input[type='radio'][name='" + id + "']:checked"
                ).val()
                var txt = $("input[type='radio'][name='" + id + "']:checked")
                    .parent()
                    .find('.txtCntr')
                    .text()
                if (id == 'IS_STAFF' || id == 'EMP_DISCOUNT') {
                    id = 'Employee Discount'
                    BIParams['' + id] = txt
                } else {
                    BIParams['' + id] = val
                    BIParams['DISPLAY_' + id] = txt
                }
            } else if ($(this).is(':checkbox')) {
                var id = this.id.substring(3)
                var val = $(this).is(':checked') ? 1 : 0
                BIParams['' + id] = val
            } else {
                var id = this.id.substring(3)
                var val = $(this).val()
                BIParams['' + id] = val
            }
        })

    // Stored Product Dynamic Control Div Select Field Value in BIPARAM
    $('#dynamiccontrol')
        .find('select')
        .each(function () {
            var id = this.id.substring(3)
            if (id == 'PR_CHANNEL') {
                id = id.slice(3)
            }
            if (id == 'LI_SMOKE') {
                id = 'Smoker'
            }
            var val = $(this).val()
            var txt = $('option:selected', this).text()
            BIParams['' + id] = txt
            /*BIParams["DISPLAY_" + id] = txt;*/
        })

    // Stored Product Reverse Input Field Value in BIPARAM
    $('#dynRenderField')
        .find('input')
        .each(function () {
            if ($(this).hasClass('dynDOB')) {
                var id = this.id.substring(3)
                var val = $('#lbl' + this.id).html()
                BIParams['' + id] = val
            } else if ($(this).is(':checkbox')) {
                var id = this.id.substring(3)
                var val = $(this).is(':checked') ? 1 : 0
                BIParams['' + id] = val
            } else {
                var id = this.id.substring(3)
                var val = $(this).val()
                BIParams['' + id] = val
            }
        })

    // Stored Product Reverse Select Field Value in BIPARAM
    $('#dynRenderField')
        .find('select')
        .each(function () {
            var id = this.id.substring(3)
            var val = $(this).val()
            var txt = $('option:selected', this).text()
            BIParams['' + id] = val
            BIParams['DISPLAY_' + id] = txt
        })

    if (!$('#ddlPR_EMRID').is(':hidden')) {
        var id = 'PR_EMRID'
        var val = $($('#ddlPR_EMRID')).val()
        var txt = $('#ddlPR_EMRID :selected').text()
        BIParams['' + id] = val
        BIParams['DISPLAY_' + id] = txt
    }

    if (!$('#ddlPR_FLATEXTRAID').is(':hidden')) {
        var id = 'PR_FLATEXTRAID'
        var val = $($('#ddlPR_FLATEXTRAID')).val()
        var txt = $('#ddlPR_FLATEXTRAID :selected').text()
        BIParams['' + id] = val
        BIParams['DISPLAY_' + id] = txt
    }
    var fundstval = $('#ddlFundStrategy option:selected').val()
    if (fundstval == '4') {
        for (var i = 0; i < modalMainArray.length; i++) {
            BIParams[
                'Trf_' +
                    '_' +
                    modalMainArray[i].category +
                    '_' +
                    modalMainArray[i].key +
                    '_id'
            ] = modalMainArray[i].key
            BIParams[
                'Trf_' +
                    '_' +
                    modalMainArray[i].category +
                    '_' +
                    modalMainArray[i].key +
                    '_value'
            ] = modalMainArray[i].value
        }
    }
    var fj = 1
    var fundPerProd = ''
    // Stored Product Fund Div Input number Field Value in BIPARAM
    $('#fundDiv .FundValueDropDwn').each(function () {
        fundPerProd = $(this).val() | 0
        var fundname = $(this).attr('datafundname')
        var fundid = $(this).attr('datafundid')

        if (fundid != '') {
            if (fundPerProd != 0) {
                BIParams['FundId' + fj] = fundid
                if (($(this).parents('div').css('display') == 'none') != true) {
                    BIParams['FundPer' + fj] = fundPerProd
                } else {
                    BIParams['FundPer' + fj] = '0'
                }

                BIParams['FundName' + fj] = fundname

                fj++
            }
        }
    })

    if (
        Masters[0].FundStrategy.length > 0 &&
        $.trim($('#ddlFundStrategy').val()) !== ''
    ) {
        /*BIParams['FUNDSTRATEGYID'] = $("#ddlFundStrategy").val();*/
        BIParams['FUND STRATEGY'] = $('#ddlFundStrategy option:selected').text()
    }

    var PWPer8 = []
    var PWPer4 = []

    for (var i = 6; i <= PT; i++) {
        PWPer4.push($('#Amt4' + i).val())
        PWPer8.push($('#Amt8' + i).val())
    }

    BIParams['PW8Value'] = PWPer8.toString()
    BIParams['PW4Value'] = PWPer4.toString()
    var PWYear = []
    var PWPer = []

    for (var sr = 1; sr < 10; sr = sr + 2) {
        var sel1 = 'sel' + sr
        var sel2 = 'sel' + (sr + 1)
        var per1 = 'Per' + (sr + 1) / 2

        if ($('#' + sel1).val() != '0') {
            for (
                var i = Number($('#' + sel1).val());
                i <= Number($('#' + sel2).val());
                i++
            ) {
                if (i == 0) continue

                PWYear.push(i)
                PWPer.push($('#' + per1).val())
            }
        }
    }

    BIParams['PWYear'] = PWYear.toString()
    BIParams['PWPercentage'] = PWPer.toString()

    var data = Masters[0].DynamicKeywordList
    var json1 = data.Keywords
    for (var i = 0; i < json1.length; ++i) {
        var KeywordName = json1[i].KeywordName.replace('@', '')
        var OnlyForUnder = json1[i].OnlyForUnderwriter
        var DefaultValue = json1[i].DefaultValue

        if (OnlyForUnder) {
            if (ParentProductID == 12023) {
                if (KeywordName.toUpperCase() == 'PRIMARY_UW') {
                    DefaultValue = $('#dynPRIMARY_UW').is(':hidden')
                        ? '2'
                        : $('#dynPRIMARY_UW').val()
                } else if (KeywordName.toUpperCase() == 'SPOUSE_UW') {
                    DefaultValue = $('#dynSPOUSE_UW').is(':hidden')
                        ? '2'
                        : $('#dynSPOUSE_UW').val()
                }
            }
            if (KeywordName.toUpperCase() != 'PR_CHANNEL') {
                BIParams[KeywordName] = DefaultValue
            }
        }
    }
    BIParams['QuotationId'] = $('#HdnQuotationNo').val()
    return BIParams
}

function ChangeToComma(id, event) {
    //alert($(id).attr('id'));
    //if (event.which != 8 && isNaN(String.fromCharCode(event.which))) {
    //    event.preventDefault(); //stop character from entering input
    //    return false;
    //}
    if (
        event.which != 8 &&
        event.which != 0 &&
        (event.which < 48 || event.which > 57)
    ) {
        // event.preventDefault(); //stop character from entering input
        $(id).val('')
        return false
    }

    if ($(id).val() == '') {
        return
    }

    //$(id).val($(id).val().split(",").join(""));
    //$(id).val(Number($(id).val())).toLocaleString('en-IN');
    $(id).val($(id).val().split(',').join(''))
    $('#sidelblSA').html(Number($(id).val()))
    var num = Number($(id).val())
    // $('#wtxtSA').html(number2text(num));

    var getSAval = Number($(id).val()).toLocaleString('en-IN')
    if (Number($(id).val()) % 1 != 0) {
        $(id).val(Number($(id).val()).split('.')[0])
    } else {
        $(id).val(getSAval)
        //$('#SumInput').html(getSAval);
    }
}

// Add Required
function addRequired(e) {
    var saVal = $(e).val().trim()
    if (
        (saVal == '' &&
            $(e).parent().parent().parent().find('select:visible').val() !=
                '-1') ||
        (saVal != '' &&
            $(e).parent().parent().parent().find('select:visible').val() ==
                '-1')
    ) {
        $(e)
            .parents('.riderParentDiv')
            .find('.form-control:visible')
            .addClass('required')
        return false
    } else {
        $(e)
            .parents('.riderParentDiv')
            .find('.form-control:visible')
            .removeClass('required')
        return true
    }
}

// Check Invalid Input
function invalidInput(isvalid) {
    var validInput = true
    $('.main-content .nameValidation').each(function () {
        if ($(this).val().match('^[a-zA-Zs. ]*$')) {
            $(this).removeClass('errorinputbox')
        } else {
            $(this).addClass('errorinputbox')

            validInput = false
        }
        if (
            (this.value == '' || this.value == '-1') &&
            !$(this).is(':disabled')
        ) {
            $(this).addClass('errorinputbox')
        }
    })
    if (isvalid == true && validInput == false) {
        $('.loader').hide()
        alert('Invalid value use only alphabet')
    }

    if ($('#Withdrawal').is(':visible')) {
        var PTVal = 99
        if (
            $('#txtFromAge_1').val() <
            Number($('#lblLI_ENTRY_AGE').html()) + 5
        ) {
            $('#txtFromAge_1').addClass('errorInput')
            $('#ValidErrorAge').removeClass('hide')
            validInput = false
        }
        $("input[name='txtToAge']").each(function (i, item) {
            $(this).removeClass('errorInput')
            if (Number($(item).val()) > PTVal) {
                $(this).addClass('errorInput')
                $('#ValidErrorAge').removeClass('hide')
                validInput = false
            }
        })

        for (var i = 1; i <= AgeCount; i++) {
            $('#txtToAge_' + i).removeClass('errorInput')
            if (
                Number($('#txtFromAge_' + i).val()) >
                Number($('#txtToAge_' + i).val())
            ) {
                $('#txtToAge_' + i).addClass('errorInput')
                $('#ValidErrorAge').removeClass('hide')
                validInput = false
            }
        }

        for (var i = 2; i <= AgeCount; i++) {
            $('#txtFromAge_' + i).removeClass('errorInput')
            if (
                Number($('#txtFromAge_' + i).val()) <
                Number($('#txtToAge_' + (i - 1)).val())
            ) {
                $('#txtFromAge_' + i).addClass('errorInput')
                $('#ValidErrorAge').removeClass('hide')
                validInput = false
            }
        }
        if (validInput == true) {
            $('#ValidErrorAge').addClass('hide')
        }
    }
    return validInput
}

// Combine All Option for sending Value in arrParam.
function CombineOptions() {
    var opts = ''
    var txts = ''
    var i = 0
    while (true) {
        var ddlopt = $('#ddlOpt' + i)
        if (typeof $('#ddlOpt' + i).val() === 'undefined') {
            break
        }

        if (!$('#ddlOpt' + i + ' option:selected').index() > 0) {
            i++
            continue
        }

        opts += $('#ddlOpt' + i + ' option:selected').val() + ','
        if (
            typeof $('#txtOption' + i).val() === 'undefined' &&
            typeof $('#chkOption' + i).val() === 'undefined'
        ) {
            txts += ','
        } else if (
            !(typeof $('#txtOption' + i).val() === 'undefined') &&
            $('#txtOption' + i).hasClass('dynDOB') &&
            !$('#txtOption1').is(':disabled')
        ) {
            if (
                $('#txtOption' + i)
                    .val()
                    .trim() != ''
            ) {
                txts += calculateAge($('#txtOption' + i).val()) + ','
            } else {
                txts += ','
            }
        } else if (
            !(typeof $('#txtOption' + i).val() === 'undefined') &&
            $('#txtOption' + i).hasClass('dynDOB') &&
            $('#txtOption1').is(':disabled') &&
            ParentProductID == 12057
        ) {
            if (
                $('#txtOption' + i)
                    .val()
                    .trim() != ''
            ) {
                txts += calculateAge($('#txtOption' + i).val()) + ','
            } else {
                txts += ','
            }
        } else if (!(typeof $('#chkOption' + i).val() === 'undefined')) {
            if ($('#chkOption' + i).is(':checked')) txts += '1,'
            else txts += '0,'
        } else {
            txts += $('#txtOption' + i).val() + ','
        }

        i++
    }
    return [opts, txts]
}

// Check is number key
function isNumberKey(evt) {
    var charCode = evt.which ? evt.which : event.keyCode
    if (charCode > 31 && (charCode < 48 || charCode > 57)) return false
    return true
}

// Download QuotaionPDF
function DownloadPDF() {
    if (BIPDF !== null && BIPDF !== '') {
        var bytes = new Uint8Array(BIPDF)
        var blob = new Blob([bytes], { type: 'application/pdf' })
        var fileName = $('#HdnQuotationNo').val() + '.pdf'
        if (window.navigator && window.navigator.msSaveOrOpenBlob) {
            window.navigator.msSaveOrOpenBlob(blob, fileName)
        } else {
            var link = document.createElement('a')
            link.href = window.URL.createObjectURL(blob)

            link.download = fileName
            link.click()
        }
    }
}

function SetShareOnWhatsApp() {
    var waContent = '\n\n ' + BIURL + ''
    var prname = prodname
    var bodycont =
        'https://wa.me/?text=Please download your Benefit Illustration for ' +
        prname +
        ':%0a' +
        encodeURIComponent(waContent) +
        '%0D%0A%0D%0ABest Regards,%0D%0APNB MetLife India Insurance Company Limited'
    $('#whatsAppShare').attr('href', bodycont)
    /*    $("#whatsAppShare").attr("href", "https://wa.me/?text=" + encodeURIComponent(waContent) + "");*/
    //$("#whatsAppShare")[0].click();
}

function SetShareOnEmail() {
    var emailContent = '\n\n ' + BIURL + ''
    var name = LIName
    var prname = prodname
    /*    $("#emailShare").attr("href", "mailto:?body=" + name+ "");*/
    /*$("#emailShare").attr("href", "mailto:?subject= PNB Metlife Benefit Illustration for " + prodname + "&body = Dear " + name + "\n, \n Please download your Benefit Illustration for " + prname + " \n " + BIURL + " \n Best Regards, \n PNB MetLife India Insurance Company Limited");*/
    /*var body = encodeURIComponent("Dear " + name + "\n, \n Please download your Benefit Illustration for " + prname + " \n " + BIURL + " \n Best Regards, \n PNB MetLife India Insurance Company Limited");*/
    var link =
        'mailto:?subject=' +
        prodname +
        ' Benefit Illustration' +
        '&body=Dear ' +
        name +
        ',%0D%0A%0D%0APlease download your Benefit Illustration for ' +
        prname +
        ':%0D%0A%0D%0A' +
        BIURL +
        '%0A%0D%0A%0D%0ABest Regards,%0D%0APNB MetLife India Insurance Company Limited'
    /*var link = "mailto:?subject= PNB Metlife Benefit Illustration for " + prodname + "&body=Dear " + name + ",%0D%0A  Please download your Benefit Illustration for " + prname + " : %0D%0A %0D%0A" + BIURL + "%0D%0A %0D%0A Best Regards,%0D%0A  PNB MetLife India Insurance Company Limited";*/
    $('#emailShare').attr('href', link)
    //$("#emailShare")[0].click();
}

function LoadCityForCallBackForm() {
    $.getJSON('js/City.json', function (data) {
        var city = ''
        var html = '<option>--Select--</option>'
        for (var i = 0; i < data.length; i++) {
            city = data[i].CityName + ', ' + data[i].StateName
            html = html + "<option value='" + city + "'>" + city + '</option>'
        }
        $('#ddlCity').html(html)

        var lstCity = data.map(function (ele) {
            return {
                label: ele.CityName + ', ' + ele.StateName,
                value: ele.CityName + ', ' + ele.StateName,
            }
        })

        //$("#txtCity").autocomplete({
        //    minLength: 1,
        //    source: lstCity,
        //    select: function (event, ui) {
        //        $("#txtCity").val(ui.item.label);
        //        $("#hdnCityId").val(ui.item.value);
        //        return false;
        //    }
        //}).data("ui-autocomplete")._renderItem = function (ul, item) {
        //    return $("<li>")
        //        .append(item.label)
        //        .appendTo(ul);
        //};
    })
}

function RedirectToCallBackPage() {
    var name = LIName
    $('#hdLiName').val(LIName)
    temp = solnname
    if (temp == undefined) {
        localStorage.removeItem('SolutionSelected')
    } else {
        localStorage['SolutionSelected'] = solnname.SolutionName
        localStorage['PlanType'] = planType
        localStorage['PlanName'] = $('#drdSelectPlan option:selected').text()
        localStorage['LAGender'] = $('input[name="chkGender"]:checked')
            .next()
            .find('span:eq(1)')
            .text()
        localStorage['LAAge'] = $('#lblLI_ENTRY_AGE')
            .text()
            .replace('years', '')
            .trim()
        localStorage['PropoGender'] = propGender
        localStorage['PropoAge'] = propAge
        localStorage['accDeathBR'] = accDeathBR
        localStorage['SerIllR'] = serIllR
        localStorage['criIllR'] = criIllR
        localStorage['accDisabBenR'] = accDisabBenR
        dataLayer.push({
            event: 'PNB-benefitIllustrator-getacallback',

            SolutionSelected: solnname.SolutionName,

            planType: planType,

            planName: $('#drdSelectPlan option:selected').text(),

            assuredGender: $('input[name="chkGender"]:checked')
                .next()
                .find('span:eq(1)')
                .text(),

            assuredAge: $('#lblLI_ENTRY_AGE')
                .text()
                .replace('years', '')
                .trim(),

            proposerGender: propGender,

            proposerAge: propAge,

            PNBMetLifeAccidentalDeathBenefitRiderPlus: accDeathBR,

            PNBMetLifeSeriousIllnessRider: serIllR,

            PNBMetLifeCriticalIllnessRider: criIllR,

            PNBMetLifeAccidentalDisabilityBenefitRider: accDisabBenR,

            category: 'PNB Benefit Illustrator',

            action: 'GET A CALL BACK',

            label: 'Get a call back form',
        })
    }
    window.location.href =
        '/SIS/CallBackForm.aspx?productId=' +
        $('#hdProductid').val() +
        '&Name=' +
        $('#hdLiName').val()
}

// Reverse Calculation Toggle
function ToggleCheck() {
    var check = $('#Premium').is(':checked')
    if (Masters[0].ReverseCalcIO.length != 0) {
        var keyInputName = Masters[0].ReverseCalcIO[0].Input
        var keyOutputName = Masters[0].ReverseCalcIO[0].Output
    }
    if (check) {
        //$("#dynRenderField").addClass('hide');
        if (
            $("#dynRenderField [data-key='" + dynkeyInputName + "']").length > 0
        ) {
            $('#dynRenderField').show()
            $('#dynRenderField').css('display', 'block')
        } else {
            $('#dynRenderField').hide()
            $('#dynRenderField').css('display', 'none')
        }
        $('[data-key="' + keyInputName + '"]').show()
        $('[data-key="' + keyOutputName + '"]').hide()
        $('[data-key="' + keyInputName + '"]')
            .find('input')
            .removeAttr('disabled')
        $('[data-key="' + keyInputName + '"]')
            .find('select')
            .removeAttr('disabled')
        $('[data-key="' + keyOutputName + '"]')
            .find('input')
            .attr('disabled', 'disabled')
        $('[data-key="' + keyOutputName + '"]')
            .find('select')
            .attr('disabled', 'disabled')
    } else {
        //$('#dynRenderField').removeClass('hide');
        if (
            $("#dynRenderField [data-key='" + keyOutputName + "']").length > 0
        ) {
            $('#dynRenderField').show()
            $('#dynRenderField').css('display', 'block')
        } else {
            $('#dynRenderField').hide()
            $('#dynRenderField').css('display', 'none')
        }
        $('[data-key="' + keyOutputName + '"]').show()
        $('[data-key="' + keyInputName + '"]').hide()
        $('[data-key="' + keyOutputName + '"]')
            .find('input')
            .removeAttr('disabled')
        $('[data-key="' + keyOutputName + '"]')
            .find('select')
            .removeAttr('disabled')
        $('[data-key="' + keyInputName + '"]')
            .find('input')
            .attr('disabled', 'disabled')
        $('[data-key="' + keyInputName + '"]')
            .find('select')
            .attr('disabled', 'disabled')
    }
}
function AddToolTip() {
    var getAllHelpTextData = Masters[0].DynamicKeywordList.Keywords
    for (var j = 0; j < getAllHelpTextData.length; j++) {
        if (
            getAllHelpTextData[j].ProductId == Number($('#hdProductid').val())
        ) {
            if (getAllHelpTextData[j].KeywordName == '@PR_ANNPREM') {
                var pptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@PR_ANNPREM'
                })[0].HelpText
                $('#txtAP').attr('data-bs-toggle', 'tooltip')
                $('#txtAP').attr('data-bs-original-title', $.trim(pptHelpText))
            } else if (getAllHelpTextData[j].KeywordName == '@PR_SA') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@PR_SA'
                })[0].HelpText
                $('#txtSA').attr('data-bs-toggle', 'tooltip')
                $('#txtSA').attr('data-bs-original-title', $.trim(ptHelpText))
            } else if (getAllHelpTextData[j].KeywordName == '@ANNUITY_MODE') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@ANNUITY_MODE'
                })[0].HelpText
                $('#dynANNUITY_MODE').attr('data-bs-toggle', 'tooltip')
                $('#dynANNUITY_MODE').attr(
                    'data-bs-original-title',
                    $.trim(ptHelpText)
                )
            } else if (getAllHelpTextData[j].KeywordName == 'SA') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == 'SA'
                })[0].HelpText
                $('#dynSA').attr('data-bs-toggle', 'tooltip')
                $('#dynSA').attr('data-bs-original-title', $.trim(ptHelpText))
            } else if (getAllHelpTextData[j].KeywordName == '@PR_SAMF') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@PR_SAMF'
                })[0].HelpText
                $('#txtSAMF').attr('data-bs-toggle', 'tooltip')
                $('#txtSAMF').attr('data-bs-original-title', $.trim(ptHelpText))
            } else if (getAllHelpTextData[j].KeywordName == '@PR_MODALPREM') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@PR_MODALPREM'
                })[0].HelpText
                $('#txtMP').attr('data-bs-toggle', 'tooltip')
                $('#txtMP').attr('data-bs-original-title', $.trim(ptHelpText))
            } else if (getAllHelpTextData[j].KeywordName == '@income_mode') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@income_mode'
                })[0].HelpText
                $('#dynincome_mode').attr('data-bs-toggle', 'tooltip')
                $('#dynincome_mode').attr(
                    'data-bs-original-title',
                    $.trim(ptHelpText)
                )
            } else if (getAllHelpTextData[j].KeywordName == '@SA_INCOME') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@SA_INCOME'
                })[0].HelpText
                $('#dynSA_INCOME').attr('data-bs-toggle', 'tooltip')
                $('#dynSA_INCOME').attr(
                    'data-bs-original-title',
                    $.trim(ptHelpText)
                )
            } else if (getAllHelpTextData[j].KeywordName == '@FUNDSTRATEGYID') {
                var ptHelpText = _.filter(getAllHelpTextData, function (e) {
                    return e.KeywordName == '@FUNDSTRATEGYID'
                })[0].HelpText
                $('#ddlFundStrategy').attr('data-bs-toggle', 'tooltip')
                $('#ddlFundStrategy').attr(
                    'data-bs-original-title',
                    $.trim(ptHelpText)
                )
            }
        }
    }
    $('[data-bs-toggle=tooltip]').tooltip()
    // console.log(Masters[0].DynamicKeywordList.Keywords)
}

function validateAlpha(e) {
    var fldId = $(e).attr('id')
    var textInput = document.getElementById(fldId).value
    textInput = textInput.replace(/[^A-Za-z0-9 ]/g, '')
    document.getElementById(fldId).value = textInput
}

jQuery(function ($) {
    $('input, select').on('inserted.bs.tooltip', function () {
        var aria = $(this).attr('aria-describedby')
        if ($(this).hasClass('errorinputbox')) {
            $('#' + aria).attr('data-color', 'danger')
        } else {
            $('#' + aria).attr('data-color', 'primary')
        }
    })
})

function dynSelectChange(e) {
    var id = e.id
    var ValueSelected = e.value

    var json = Masters[0].InputKeywordDependency
    if (json.length > 0) {
        //Filter Json with Selected Id
        if (json[0].SelectedKeywordType == 'Option') {
            json = 'ddlOpt' + json.map((x) => x.SelectedKeyword - 1)
        } else if (json[0].SelectedKeywordType == 'InputKeyword') {
            json = json.filter(
                (x) =>
                    x.SelectedKeyword.toUpperCase().replace('@', 'DYN') ==
                    id.toUpperCase()
            )
        }
        //Getting distict dependent keywords
        var distinctDependentKeywords = [
            ...new Set(json.map((x) => x.DependentKeyword)),
        ]
        //Group by dependent keyword
        var dependentKeywordGroup = groupBy(json, 'DependentKeyword')

        for (var g = 0; g < distinctDependentKeywords.length; ++g) {
            json = dependentKeywordGroup[distinctDependentKeywords[g]]
            if (json[0].DependentKeywordType == 'Option') {
                var DependentKeyword =
                    'ddlOpt' + json[0].map((x) => x.DependentKeyword - 1)
            } else if (json[0].DependentKeywordType == 'InputKeyword') {
                var DependentKeyword = json[0].DependentKeyword.replace(
                    '@',
                    'dyn'
                )
            }

            for (var i = 0; i < json.length; ++i) {
                var SelectedValue = json[i].SelectedValue.split(',')
                var DependentValue = json[i].DependentValue.split(',')
                var DependentDefaultValue = json[i].DependentDefaultValue
                if (json[0].DependentKeywordType == 'Option') {
                    $(
                        '.' +
                            'divoption' +
                            json[0].map((x) => x.DependentKeyword - 1)
                    )
                } else if (json[0].DependentKeywordType == 'InputKeyword') {
                    $(
                        '.' + DependentKeyword.replace('dyn', '').toUpperCase()
                    ).removeClass('hide')
                }
                if (SelectedValue.includes(ValueSelected)) {
                    $('#' + DependentKeyword + ' > option').each(function () {
                        if (DependentValue.includes(this.value)) {
                            this.disabled = false
                        } else {
                            this.disabled = true
                        }
                    })

                    if (
                        DependentDefaultValue != null &&
                        DependentDefaultValue != ''
                    ) {
                        $('#' + DependentKeyword).val(DependentDefaultValue)
                    } else {
                        $('#' + DependentKeyword).val('-1')
                    }
                    break
                } else {
                    $('#' + DependentKeyword + ' > option').each(function () {
                        this.disabled = false
                    })

                    $('#' + DependentKeyword).val('-1')
                }
            }

            $('#' + DependentKeyword).select2({
                minimumResultsForSearch: 200,
            })
        }
    }
    if (FieldsSequence.length > 0) {
        var triggerfunctiondata = FieldsSequence.filter(
            (p) =>
                p.FieldType.toUpperCase() == 'INPUTKEYWORD' &&
                (p.FieldId.toUpperCase() ==
                    id.replace('dyn', '').toUpperCase() ||
                    p.FieldId.toUpperCase() ==
                        '@' + id.replace('dyn', '').toUpperCase())
        )
        var triggerFunction =
            triggerfunctiondata.length > 0
                ? triggerfunctiondata.map((p) => p.ChangeTriggerFunction)[0]
                : ''
        if (
            triggerFunction != null &&
            triggerFunction != '' &&
            triggerFunction != 'NULL'
        ) {
            //if (triggerFunction != null && triggerFunction != '' && triggerFunction.toUpperCase().includes("GETPPTLIST")) {
            eval(triggerFunction)
            //GetPPTList(0);
        }
    }
}

// Load Default Data
function LoadDefaultData(fieldType, fieldId, inputFieldType) {
    if (FieldsSequence.length == 0) return 'ITS NOT FOUND'

    var kw = $.grep(FieldsSequence, function (e) {
        return (
            ((e.FieldId != null && e.FieldId == fieldId) ||
                e.FieldId == null) &&
            e.FieldType.toUpperCase() == fieldType.toUpperCase()
        )
    })
    if ($(kw).length == 0) return 'ITS NOT FOUND'

    var retvalue = kw[0].Default
    if (retvalue == null) return 'ITS NOT FOUND'
    if (fieldType.toUpperCase() == 'OPTION') {
        var OptionFieldType = $.grep(Masters[0].OptionMaster, function (n) {
            return n.OptionLevelId == fieldId
        }).map((p) => p.InputFieldType)[0]
        if (
            OptionFieldType == null &&
            inputFieldType.toUpperCase() != 'DROPDOWN'
        )
            return 'ITS NOT FOUND'
    }

    var FunctionFieldName
    if (fieldType.toUpperCase() == 'OPTION') {
        FunctionFieldName = 'ddlOpt' + eval(fieldId - 1)
    } else if (fieldType.toUpperCase() == 'INPUTKEYWORD') {
        FunctionFieldName = 'dyn' + fieldId.replace('@', '')
    } else if (fieldType.toUpperCase() == 'PT') {
        FunctionFieldName = 'ddlPT'
    } else if (fieldType == 'PPT') {
        FunctionFieldName = 'ddlPPT'
    } else if (fieldType.toUpperCase() == 'MODE') {
        FunctionFieldName = 'dynInput_Mode'
    }

    if (retvalue.toUpperCase() == 'HIGHEST') {
        var temp = 0
        var currentValue
        $('#' + FunctionFieldName + ' option').each(function (i, v) {
            if (!v.text.toUpperCase().includes('SELECT')) {
                currentValue = v.text
                retvalue = Math.max(temp, currentValue)
                temp = retvalue
            }
        })
        $('#' + FunctionFieldName + ' option').map(function () {
            if ($(this).text() == retvalue) retvalue = $(this).val()
        })
    } else if (retvalue.toUpperCase() == 'LOWEST') {
        var temp = 0
        var currentValue
        $('#' + FunctionFieldName + ' option').each(function (i, v) {
            if (!v.text.toUpperCase().includes('SELECT')) {
                currentValue = v.test
                retvalue = Math.min(temp, currentValue)
                temp = retvalue
            }
        })
        $('#' + FunctionFieldName + ' option').map(function () {
            if ($(this).text() == retvalue) retvalue = $(this).val()
        })
    }

    return retvalue
}

function SequencingFields() {
    //if ($('#hdProductid').val() == "40045" || $('#hdProductid').val() == "40048") {
    //    $('#divPT').insertAfter('#divPPT');
    //    $('#divoption0').insertBefore('#divPPT');
    //    $('#divoption1').insertBefore('#divPPT');
    //    $('#divoption3').insertAfter('#divPPT');
    //    //dynCtrl.insertAfter('#divtxtOption' + i);
    //    //defField.insertAfter('#divtxtOption' + i);
    //}
}

var FieldsSequence = []
var ptSeq = 999
var pptSeq = 999

function LoadSequencingFields() {
    for (var i = 0; i < FieldsSequence.length; ++i) {
        var FieldType = FieldsSequence[i].FieldType.toUpperCase()
        var FieldId = FieldsSequence[i].FieldId
        var FieldSequence = FieldsSequence[i].SequenceNo
        var TriggerFunction = FieldsSequence[i].ChangeTriggerFunction
        var DefaultValue = FieldsSequence[i].Default
        var FieldName, FunctionFieldName
        if (FieldType == 'OPTION') {
            var OptionFieldType = $.grep(Masters[0].OptionMaster, function (n) {
                return n.OptionLevelId == FieldId
            }).map((p) => p.InputFieldType)[0]
            if (OptionFieldType != null) {
                FieldName = 'divtxtOption' + eval(FieldId - 1)
            } else {
                FieldName = 'divoption' + eval(FieldId - 1)
            }
            FunctionFieldName = 'ddlOpt' + eval(FieldId - 1)
        } else if (FieldType == 'INPUTKEYWORD') {
            FieldName = 'divkeyword' + FieldId.replace('@', '')
            FunctionFieldName = 'dyn' + FieldId.replace('@', '')
        } else if (FieldType == 'PT') {
            FieldName = 'divPT'
            FunctionFieldName = 'ddlPT'
        } else if (FieldType == 'PPT') {
            FieldName = 'divPPT'
            FunctionFieldName = 'ddlPPT'
        } else if (FieldType == 'MODE') {
            FieldName = 'divMode'
            FunctionFieldName = 'dynInput_Mode'
        }

        if (FieldSequence == 1 && FieldType != 'PT') {
            $('#' + FieldName).insertBefore('#divPT')
        } else if (FieldSequence == 1 && FieldType == 'PT') {
        } else {
            $('#' + FieldName).insertAfter('#' + PreviousFieldName)
        }

        if (FieldType == 'OPTION' && FieldSequence == 1) {
            LoadSubOptions(FieldId, 'default', 0)
        }
        var PreviousFieldName = FieldName
        var PreviousFunctionFieldName = FunctionFieldName
        var PreviousFieldId = 0
        if (FieldType == 'OPTION') PreviousFieldId = FieldId
    }
}
