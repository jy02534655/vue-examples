import { Component, Vue } from 'vue-property-decorator';
@Component({
})
export class mixinGridMerge extends Vue {
    mergeList: any = []
    rowspanMethod({ row, _rowIndex, column, visibleData }: any) {
        const fields = this.mergeList,
            property = column.property,
            cellValue = row[property];
        const data = this.calculateRowspan(fields, {
            row,
            _rowIndex,
            visibleData,
            property,
            cellValue
        });
        if (data) {
            return data;
        }
    }

    calculateRowspan(
        fields: any,
        { _rowIndex, visibleData, property, cellValue }: any
    ) {
        if (cellValue && fields.includes(property)) {
            const prevRow = visibleData[_rowIndex - 1];
            let nextRow = visibleData[_rowIndex + 1];
            if (prevRow && prevRow[property] === cellValue) {
                return { rowspan: 0, colspan: 0 };
            } else {
                let countRowspan = 1;
                while (nextRow && nextRow[property] === cellValue) {
                    nextRow = visibleData[++countRowspan + _rowIndex];
                }
                if (countRowspan > 1) {
                    return { rowspan: countRowspan, colspan: 1 };
                }
            }
        }
        return null;
    }
}