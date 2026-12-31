package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createLinksTable(ctx context.Context) error {
	return schema.Create(ctx, "links", func(table *schema.Blueprint) {
		table.ID()
		table.Text("url")
		table.String("code").Length(8).Unique()
		table.Integer("clicks").Default(0)
		table.Timestamp("expires_at").Nullable()
		table.Timestamps()
	})
}
