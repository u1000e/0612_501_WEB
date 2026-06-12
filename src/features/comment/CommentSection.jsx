import { useState, useEffect } from "react";
import {
  Body,
  CommentInput,
  CommentItem,
  DateText,
  Empty,
  Form,
  Heading,
  List,
  LoginHint,
  Meta,
  Section,
  SubmitButton,
  Writer,
} from "./styles/Comment.styles";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const CommentSection = ({ boardNo }) => {
  const { isLogin } = useAuth();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [loading, isLoading] = useState(false);

  const load = () => {
    api
      .get("/comments", { params: { boardNo } })
      .then((result) => setComments([...result.data.data]));
  };

  useEffect(() => {
    load();
  }, [boardNo]);

  const onSubmit = async () => {
    isLoading(true);
    try {
      await api.post("/comments", {
        refBoardNo: boardNo,
        commentContent: content,
      });
      setContent("");
      load();
    } catch {
      alert("댓글 작성에 실패했습니다.");
    } finally {
      isLoading(false);
    }
  };
  /*
    미션 : 팀별로 익명게시판(CRUD) 만들기(구현하기)
    1. 익명게시판 테이블 설계하기 -> 구현하기
    2. 익명게시판 API 구현하기
    3. 익명게시판 UI 구현하기
    4. 붙이기
    5. 테스트하기
    6. 발표자료준비
    7. 발표
    발표내용 : 1번 팀소개 : 안녕하세요 저희는 XXX(팀이름)입니다!
                           저희 팀의 구성원은 ~~~~~~ 입니다.
              2번 익명게시판 설명 : 저희는 어떻게 어떻게 익명게시판을 구현하기위해 
                                   어떻게 생각해봤습니다(설계의 주안점)
              3번 기능시연 : 잘돌아가는거 보여주기
              4번 핵심 로직 설명 : 코드 설명 젤중요한거 하나 하기(길게말고)
              5번 질문받겠습니다.
              6번 감사합니다 다들 박수 짝짞짞~

    내일 발표 -> 2시에 발표

    미션 스따뜨
    1번 테이블에 날짜 타입 컬럼 타입 => TIMESTAMP
    2번 DTO에 날짜 타입 필드 타입 => LocalDateTime
    수업부터 함

    미숀 추가 익명댓글까지 추가하기
  */

  return (
    <Section>
      <Heading>댓글</Heading>
      {isLogin ? (
        <Form>
          <CommentInput
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="댓글을 작성해보아요~"
          />
          <SubmitButton
            disabled={loading || !content.trim()}
            onClick={onSubmit}
          >
            {loading
              ? "등록 중..."
              : !content.trim()
                ? "내용을 입력하세요"
                : "댓글 등록"}
          </SubmitButton>
        </Form>
      ) : (
        <LoginHint>댓글 작성은 로그인이 필요합니다.</LoginHint>
      )}
      <br />

      {comments.length === 0 ? (
        <Empty>첫 댓글을 남겨보시와요.</Empty>
      ) : (
        <List>
          {comments.map((c) => (
            <CommentItem key={c.commentNo}>
              <Meta>
                <Writer>{c.commentWriter}</Writer>
                <DateText>{c.createDate}</DateText>
              </Meta>
              <Body>{c.commentContent}</Body>
            </CommentItem>
          ))}
        </List>
      )}
    </Section>
  );
};

export default CommentSection;
