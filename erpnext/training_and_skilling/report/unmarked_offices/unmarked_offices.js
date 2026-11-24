// Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.query_reports["Unmarked Offices"] = {
	"filters": [
		{
			"fieldname": "date",
			"label": __("Date"),
			"fieldtype": "Date",
			"default": frappe.datetime.get_today(),
			"reqd": 1
		},
		{
			"fieldname": "only_unmarked",
			"label": __("Only offices with unmarked Desuups"),
			"fieldtype": "Check",
			"default": 1
		}
	]
};
