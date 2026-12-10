ALTER TABLE users ADD COLUMN deleted_at TIMESTAMPTZ;
ALTER TABLE users DROP CONSTRAINT users_kakao_user_id_key;
CREATE UNIQUE INDEX uq_users_active_kakao ON users(kakao_user_id) WHERE deleted_at IS NULL;
CREATE TABLE user_deletion_audit (
 user_id BIGINT PRIMARY KEY REFERENCES users(user_id),
 admin_session_id UUID NOT NULL REFERENCES admin_sessions(session_id),
 deleted_at TIMESTAMPTZ NOT NULL
);
ALTER TABLE oauth_attempts ADD COLUMN created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;
