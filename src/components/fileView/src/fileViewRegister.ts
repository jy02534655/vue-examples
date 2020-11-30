import Vue from 'vue';
import fileView from './fileView.vue'

const FileViewConstructor = Vue.extend(fileView);

const imageType = ['jpg', 'jpeg', 'bmp', 'png', 'gif'];

function fileInit(fileList: any) {
    return fileList.map((item: any) => {
        return {
            name: item.name,
            url: item.url,
            type: item.type || getType(item.url)
        }
    })
}

function getType(url: string) {
    // 处理带占位符的url  如：XXXX.jpg?XXXXXXXXXXXXXXXXXXX
    url = url.split('?')[0];
    const suffix = url.substr(url.lastIndexOf(".") + 1).toLowerCase();
    if (imageType.indexOf(suffix) !== -1) {
        return "image";
    }
    if (suffix === 'pdf') {
        return "pdf";
    }
    return "";
}

// function getName(url: string) {
//     const fileName = url.substr(url.lastIndexOf('/') + 1);
//     return fileName.substr(0, fileName.lastIndexOf('.'));
// }

/**
 *
 * @param fileList 文件数组
 * @param viewIndex 默认第一个展示文件的index
 * @param downLoad 是否有下载按钮 有的话参数为function 回调参数为当前展示文件对象数据
 * @param dKey 列表展示文件循环绑定的key
 * @returns {{downLoad: *, dKey: string, viewIndex: number, fileList: *}}
 */
export default (fileList = [], viewIndex = 0, downLoad = null, dKey = 'url') => {
    const showFileDom = new FileViewConstructor({
        el: document.createElement('div'),
        data() {
            return { fileList: fileInit(fileList), viewIndex, downLoad, dKey }
        },
        mounted() {
            this.$nextTick(() => {
                const emBedButtons = document.getElementById("buttons");
                console.log("----", emBedButtons);
            })
        }
    });
    document.body.appendChild(showFileDom.$el);
};

