/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template

 * Multi-Tenant SaaS Starter Kit - Shared UI Helpers
 */
const SaasUI = (() => {
    function calculateLineTotal(qtyInputId, priceInputId, displayId) {
        const qtyEl = document.getElementById(qtyInputId);
        const priceEl = document.getElementById(priceInputId);
        const displayEl = document.getElementById(displayId);
        if (!qtyEl || !priceEl || !displayEl) return;

        const qty = parseFloat(qtyEl.value) || 0;
        const price = parseFloat(priceEl.value) || 0;
        displayEl.innerText = (qty * price).toFixed(2);
    }

    function calculateTaxInclusive(qty, unitPrice, taxRate = 0.15) {
        const total = qty * unitPrice;
        const subTotal = total / (1 + taxRate);
        const taxAmount = total - subTotal;
        return {
            subTotal: subTotal.toFixed(2),
            taxAmount: taxAmount.toFixed(2),
            total: total.toFixed(2)
        };
    }

    function attachStockGuard(formId, selectId, qtyInputId, alertBoxId, alertTextId) {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener('submit', function (e) {
            const sel = document.getElementById(selectId);
            const opt = sel.options[sel.selectedIndex];
            const avail = parseFloat(opt.getAttribute('data-stock')) || 0;
            const qty = parseFloat(document.getElementById(qtyInputId).value) || 0;

            if (avail <= 0 || qty > avail) {
                e.preventDefault();
                const alertBox = document.getElementById(alertBoxId);
                const alertTxt = document.getElementById(alertTextId);
                alertTxt.innerText = avail <= 0
                    ? `Transaction blocked: no inventory available for ${sel.value} (0.00 in stock).`
                    : `Transaction blocked: requested ${qty.toFixed(2)} exceeds available stock (${avail.toFixed(2)}).`;
                alertBox.style.display = 'block';
            }
        });
    }

    function initVendorAutoCode(selectId, newContainerId, newInputId, hiddenNameId, codeOutputId) {
        const select = document.getElementById(selectId);
        const container = document.getElementById(newContainerId);
        const newInput = document.getElementById(newInputId);
        const hiddenName = document.getElementById(hiddenNameId);
        const codeOutput = document.getElementById(codeOutputId);
        if (!select || !codeOutput) return;

        const nextCode = codeOutput.getAttribute('data-next-code') || 'SUP-0001';

        select.addEventListener('change', function () {
            if (this.value === '__ADD_NEW__') {
                container.classList.remove('d-none');
                newInput.required = true;
                newInput.focus();
                hiddenName.value = newInput.value.trim();
                codeOutput.value = newInput.value.trim() ? nextCode : '';
            } else {
                container.classList.add('d-none');
                newInput.required = false;
                newInput.value = '';
                const opt = this.options[this.selectedIndex];
                codeOutput.value = opt.getAttribute('data-sup-code') || '';
                hiddenName.value = this.value;
            }
        });

        newInput.addEventListener('input', function () {
            const typed = this.value.trim();
            hiddenName.value = typed;
            codeOutput.value = typed.length > 0 ? nextCode : '';
        });
    }

    function restoreBootstrapTabFromUrl(paramName = 'tab') {
        const tab = new URLSearchParams(window.location.search).get(paramName);
        if (tab) {
            const trigger = document.querySelector(`button[data-bs-target='#${tab}']`);
            if (trigger && window.bootstrap) {
                new bootstrap.Tab(trigger).show();
            }
        }
    }

    function cleanUrlQueryParams(keys) {
        const urlParams = new URLSearchParams(window.location.search);
        if (keys.some(k => urlParams.has(k))) {
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    function toggleAuditFilterModes(dateModeId, startLabelId, endLabelId, endInputId, amountModeId, minInputId, maxInputId) {
        const dateModeEl = document.getElementById(dateModeId);
        if (dateModeEl) {
            const isSpecific = dateModeEl.value === 'SPECIFIC';
            document.getElementById(startLabelId).textContent = isSpecific ? 'Date' : 'Start';
            document.getElementById(endLabelId).style.display = isSpecific ? 'none' : '';
            document.getElementById(endInputId).style.display = isSpecific ? 'none' : '';
        }
        const amountModeEl = document.getElementById(amountModeId);
        if (amountModeEl) {
            const isExact = amountModeEl.value === 'EXACT';
            const minInput = document.getElementById(minInputId);
            const maxInput = document.getElementById(maxInputId);
            minInput.placeholder = isExact ? 'Exact Amount' : 'Min';
            maxInput.style.display = isExact ? 'none' : '';
        }
    }

    return {
        calculateLineTotal,
        calculateTaxInclusive,
        attachStockGuard,
        initVendorAutoCode,
        restoreBootstrapTabFromUrl,
        cleanUrlQueryParams,
        toggleAuditFilterModes
    };
})();
