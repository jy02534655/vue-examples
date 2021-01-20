import { Component, Vue } from 'vue-property-decorator';
import {
    request
} from '@/utils/data/request'
@Component({
})
export class mixinFile extends Vue {
    // 查看附件点击事件
    onFileClick(value: any) {
        const me = this as any;
        if (value) {
            const list = value.split(","),
                data: any = [], basisUrl = process.env.VUE_APP_SHOWURL;
            list.forEach((item: any) => {
                const url = me.getRealUrl(item);
                data.push({ url: `${basisUrl}${url}`, downloadUrl: url });
            });
            me.$ZbFileView(data, 0, (file: any) => {
                me.downFile(file.url)
            });
        }
    }
    // 打开链接
    onOpenClick(value: any) {
        if (value) {
            window.open(value)
        }
    }
    // 下载文件
    downFile(url: string) {
        const downloadUrl = process.env.VUE_APP_FILEURL;
        window.open(`${downloadUrl}download?path=${this.getRealUrl(url)}`, " _blank")
    }
    // 批量下载文件
    downList(paths: string) {
        const downloadUrl = process.env.VUE_APP_FILEURL;
        request({
            withCredentials: false,
            url: `${downloadUrl}pack`,
            method: 'post',
            data: `paths=${paths}`,
            headers: {
                "Content-Type":
                    "application/x-www-form-urlencoded"
            }
        }).then((data) => {
            this.downFile(data);
        })
    }
    // 获取真实url(排除了前缀)
    getRealUrl(url: string) {
        const basisUrl: any = process.env.VUE_APP_SHOWURL;
        return url.replace(basisUrl, '');
    }
}