// Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.query_reports["Office Attendance Summary"] = {
	"filters": [
		{
			"fieldname": "from_date",
			"label": __("From Date"),
			"fieldtype": "Date",
			"default": frappe.datetime.month_start(),
			"reqd": 1
		},
		{
			"fieldname": "to_date",
			"label": __("To Date"),
			"fieldtype": "Date",
			"default": frappe.datetime.get_today(),
			"reqd": 1
		},
		{
			"fieldname": "group_by",
			"label": __("Group By"),
			"fieldtype": "Select",
			"options": ["Desuup", "Office"],
			"default": "Desuup"
		},
		{
			"fieldname": "branch",
			"label": __("Office (Branch)"),
			"fieldtype": "Link",
			"options": "Branch"
		},
		{
			"fieldname": "desuup",
			"label": __("Desuup"),
			"fieldtype": "Link",
			"options": "Desuup"
		}
	]
};
