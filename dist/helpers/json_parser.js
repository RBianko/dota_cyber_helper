"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jsonViewer = void 0;
const jsonViewer = (json, collapsible = false) => {
    var TEMPLATES = {
        item: '<div class="json__item"><div class="json__key">%KEY%</div><div class="json__value json__value--%TYPE%">%VALUE%</div></div>',
        itemCollapsible: '<label class="json__item json__item--collapsible"><input type="checkbox" class="json__toggle"/><div class="json__key">%KEY%</div><div class="json__value json__value--type-%TYPE%">%VALUE%</div>%CHILDREN%</label>',
        itemCollapsibleOpen: '<label class="json__item json__item--collapsible"><input type="checkbox" checked class="json__toggle"/><div class="json__key">%KEY%</div><div class="json__value json__value--type-%TYPE%">%VALUE%</div>%CHILDREN%</label>'
    };
    function createItem(key, value, type) {
        var element = TEMPLATES.item.replace('%KEY%', key);
        if (type == 'string') {
            element = element.replace('%VALUE%', '"' + value + '"');
        }
        else {
            element = element.replace('%VALUE%', value);
        }
        element = element.replace('%TYPE%', type);
        return element;
    }
    function createCollapsibleItem(key, value, type, children) {
        var tpl = 'itemCollapsible';
        if (collapsible) {
            tpl = 'itemCollapsibleOpen';
        }
        var element = TEMPLATES[tpl].replace('%KEY%', key);
        element = element.replace('%VALUE%', type);
        element = element.replace('%TYPE%', type);
        element = element.replace('%CHILDREN%', children);
        return element;
    }
    function handleChildren(key, value, type) {
        var html = '';
        for (var item in value) {
            var _key = item, _val = value[item];
            html += handleItem(_key, _val);
        }
        return createCollapsibleItem(key, value, type, html);
    }
    function handleItem(key, value) {
        let json = value;
        if (key == 'data') {
            json = JSON.parse(value);
        }
        var type = typeof json;
        if (type === 'object') {
            return handleChildren(key, json, type);
        }
        return createItem(key, json, type);
    }
    function parseObject(obj) {
        var _result = '<div class="json">';
        for (var item in obj) {
            var key = item, value = obj[item];
            _result += handleItem(key, value);
        }
        _result += '</div>';
        return _result;
    }
    return parseObject(json);
};
exports.jsonViewer = jsonViewer;
