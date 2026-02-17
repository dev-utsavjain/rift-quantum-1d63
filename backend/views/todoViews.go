package views

type CreateTodoRequest struct {
	Text      string `json:"text"`
	Completed *bool  `json:"completed,omitempty"`
}

type UpdateTodoRequest struct {
	Text      *string `json:"text,omitempty"`
	Completed *bool   `json:"completed,omitempty"`
}
