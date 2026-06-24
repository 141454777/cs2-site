/**
 * CS2 主题网站 - 主JavaScript文件
 * 江西师范大学人工智能学院
 * 《网页设计与制作》期末课程设计
 */

// ===== 页面加载完成后执行 =====
document.addEventListener('DOMContentLoaded', function() {

    // 初始化返回顶部按钮
    initBackToTop();

    // 初始化表单验证
    initFormValidation();

    // 初始化表单结果页面
    initFormResult();

    // 初始化导航高亮
    initNavHighlight();
});

// ===== 返回顶部按钮 =====
function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== 表单验证（正则表达式校验 - 第七章内容） =====
function initFormValidation() {
    var form = document.getElementById('playerForm');
    if (!form) return;

    var inputs = form.querySelectorAll('input[pattern]');

    // 实时校验 - 输入时检查格式
    inputs.forEach(function(input) {
        input.addEventListener('input', function() {
            validateField(this);
        });

        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

/**
 * 校验单个字段
 * 使用正则表达式（pattern属性）进行格式验证
 */
function validateField(field) {
    var pattern = field.getAttribute('pattern');
    var value = field.value.trim();

    // 如果字段为空且不是必填，跳过验证
    if (value === '' && !field.hasAttribute('required')) {
        field.classList.remove('error');
        return true;
    }

    // 如果字段为空且是必填
    if (value === '' && field.hasAttribute('required')) {
        field.classList.add('error');
        return false;
    }

    // 使用正则表达式校验
    if (pattern) {
        var regex = new RegExp(pattern);
        if (regex.test(value)) {
            field.classList.remove('error');
            return true;
        } else {
            field.classList.add('error');
            return false;
        }
    }

    return true;
}

/**
 * 表单整体验证（提交时调用）
 * 验证所有包含pattern属性的输入字段
 */
function validateForm() {
    var form = document.getElementById('playerForm');
    if (!form) return false;

    var inputs = form.querySelectorAll('input[pattern]');
    var isValid = true;

    inputs.forEach(function(input) {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    // 验证select必填字段
    var selects = form.querySelectorAll('select[required]');
    selects.forEach(function(select) {
        if (select.value === '') {
            select.classList.add('error');
            isValid = false;
        } else {
            select.classList.remove('error');
        }
    });

    // 如果有错误，滚动到第一个错误字段
    if (!isValid) {
        var firstError = form.querySelector('.error');
        if (firstError) {
            firstError.focus();
        }
        alert('请检查表单中的红色标记字段，确保所有信息格式正确！');
        return false;
    }

    // 验证通过，将表单数据存储到sessionStorage，以便结果页面显示
    saveFormData();
    return true;
}

/**
 * 保存表单数据到 sessionStorage
 * 供 form-result.html 页面读取显示
 */
function saveFormData() {
    var form = document.getElementById('playerForm');
    if (!form) return;

    // 获取昵称
    var nickname = document.getElementById('nickname');
    if (nickname) sessionStorage.setItem('form_nickname', nickname.value);

    // 获取姓名
    var realname = document.getElementById('realname');
    if (realname) sessionStorage.setItem('form_realname', realname.value);

    // 获取邮箱
    var email = document.getElementById('email');
    if (email) sessionStorage.setItem('form_email', email.value);

    // 获取手机
    var phone = document.getElementById('phone');
    if (phone) sessionStorage.setItem('form_phone', phone.value);

    // 获取年龄
    var age = document.getElementById('age');
    if (age) sessionStorage.setItem('form_age', age.value);

    // 获取段位
    var rank = document.getElementById('rank');
    if (rank) sessionStorage.setItem('form_rank', rank.value);

    // 获取游戏时长
    var hours = document.getElementById('hours');
    if (hours) sessionStorage.setItem('form_hours', hours.value);

    // 获取主用武器
    var weapon = document.getElementById('mainWeapon');
    if (weapon) sessionStorage.setItem('form_weapon', weapon.value);

    // 获取个人简介
    var bio = document.getElementById('bio');
    if (bio) sessionStorage.setItem('form_bio', bio.value);

    // 获取选中的地图（复选框）
    var mapCheckboxes = document.querySelectorAll('input[name="maps"]:checked');
    var selectedMaps = [];
    mapCheckboxes.forEach(function(cb) {
        selectedMaps.push(cb.value);
    });
    sessionStorage.setItem('form_maps', selectedMaps.join('、'));
}

// ===== 表单结果页面初始化 =====
function initFormResult() {
    // 检查是否在结果页面
    if (!document.getElementById('resultTable')) return;

    // 从sessionStorage读取数据并显示
    var fields = [
        { id: 'displayNickname', key: 'form_nickname', suffix: '' },
        { id: 'displayRealname', key: 'form_realname', suffix: '' },
        { id: 'displayEmail', key: 'form_email', suffix: '' },
        { id: 'displayPhone', key: 'form_phone', suffix: '' },
        { id: 'displayAge', key: 'form_age', suffix: ' 岁' },
        { id: 'displayRank', key: 'form_rank', suffix: '' },
        { id: 'displayHours', key: 'form_hours', suffix: ' 小时' },
        { id: 'displayWeapon', key: 'form_weapon', suffix: '' },
        { id: 'displayBio', key: 'form_bio', suffix: '' },
        { id: 'displayMaps', key: 'form_maps', suffix: '' }
    ];

    var hasData = false;

    fields.forEach(function(field) {
        var el = document.getElementById(field.id);
        if (el) {
            var value = sessionStorage.getItem(field.key);
            if (value && value !== '') {
                el.textContent = value + field.suffix;
                hasData = true;
            } else {
                el.textContent = '未填写';
            }
        }
    });

    // 如果没有数据（直接访问该页面），显示提示
    if (!hasData) {
        var resultContainer = document.querySelector('.result-container');
        if (resultContainer) {
            resultContainer.innerHTML = '<div class="result-icon">ℹ️</div>' +
                '<h2>暂无提交数据</h2>' +
                '<p>您还没有提交登记表单，请先填写玩家登记信息。</p>' +
                '<div style="margin-top:20px;">' +
                '<a href="form.html" class="btn btn-primary">前往填写</a>' +
                '<a href="../index.html" class="btn btn-secondary" style="margin-left:10px;">返回首页</a>' +
                '</div>';
        }
    }
}

// ===== 导航高亮 =====
function initNavHighlight() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';

    var navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(function(link) {
        link.classList.remove('active');
        var href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}
