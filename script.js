javascript
// 配置 - Google Apps Script URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby8TtpgIczt4nBE9dVATjtmwF3XeoDXLEoErj88792khaBv3lRH9ApYYvTY9A78cKCSKg/exec';

// 等待页面加载完成
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('assessmentForm');
    const resultDiv = document.getElementById('result');
    const reportContent = document.getElementById('reportContent');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('span');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        // 显示加载状态
        btnText.textContent = 'AI正在生成您的专属报告...';
        spinner.style.display = 'block';
        submitBtn.disabled = true;
        
        try {
            // 收集表单数据
            const formData = {
                name: document.getElementById('name').value.trim(),
                contact: document.getElementById('contact').value.trim(),
                gpa: document.getElementById('gpa').value.trim(),
                country: document.getElementById('country').value,
                major: document.getElementById('major').value.trim()
            };
            
            // 验证必填字段
            if (!formData.name || !formData.contact || !formData.gpa || !formData.country || !formData.major) {
                throw new Error('请填写所有必填字段！');
            }
            
            // 发送数据到Google Apps Script
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.status === 'success') {
                // 显示AI报告
                reportContent.textContent = result.aiReport;
                resultDiv.style.display = 'block';
                
                // 滚动到结果区域
                setTimeout(() => {
                    resultDiv.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);
                
            } else {
                throw new Error(result.message || '服务器返回错误');
            }
            
        } catch (error) {
            console.error('Error:', error);
            alert('提交失败: ' + error.message);
        } finally {
            // 恢复按钮状态
            btnText.textContent = '获取我的AI选校报告';
            spinner.style.display = 'none';
            submitBtn.disabled = false;
        }
    });
    
    // 表单验证样式
    document.querySelectorAll('input, select').forEach(element => {
        element.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#2ecc71';
            }
        });
    });
});