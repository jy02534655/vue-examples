/*
 * @Author: 赵修瞾
 * @Date: 2020-04-30 17:08:37
 * @LastEditors: 赵修瞾
 * @LastEditTime: 2020-04-30 17:09:45
 * @FilePath: \src\init\table.js
 * @Description:
 */
import Vue from 'vue'
import 'xe-utils'
import VXETable from 'vxe-table'
import 'vxe-table/lib/style.css'
import VXETablePluginElement from 'vxe-table-plugin-element'
import 'vxe-table-plugin-element/dist/style.css'
import VXETablePluginExportXLSX from 'vxe-table-plugin-export-xlsx'

Vue.use(VXETable)
VXETable.use(VXETablePluginElement)
VXETable.use(VXETablePluginExportXLSX)